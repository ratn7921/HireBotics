import mongoose from "mongoose";
import dotenv from "dotenv";
import { Job } from "./models/job.model.js";
import { Company } from "./models/company.model.js";
import { User } from "./models/user.model.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// CONFIGURATION
const DATA_FILE = "jobs_data.json"; // Name of your JSON file
// Dynamically find an admin (recruiter) user
const getAdminUser = async () => {
    // Prefer a recruiter role
    let admin = await User.findOne({ role: 'recruiter' });
    if (!admin) {
        // Fallback to any user
        admin = await User.findOne({});
    }
    return admin;
};

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected successfully');
    } catch (error) {
        console.error('MongoDB connection failed:', error);
        process.exit(1);
    }
};

const importData = async () => {
    await connectDB();

    try {
        // 1. Find the Admin User
        const adminUser = await getAdminUser();
        if (!adminUser) {
            console.error('No admin (recruiter) user found.');
            process.exit(1);
        }
        console.log(`Assigning jobs to Admin: ${adminUser.fullname} (${adminUser._id})`);

        // 2. Read Data File
        const dataPath = path.join(__dirname, DATA_FILE);
        if (!fs.existsSync(dataPath)) {
            console.error(`Data file not found at ${dataPath}`);
            process.exit(1);
        }
        const rawData = fs.readFileSync(dataPath, 'utf-8');
        const jobsData = JSON.parse(rawData);
        console.log(`Found ${jobsData.length} jobs to import.`);

        // 3. Process Jobs
        let jobsCreated = 0;
        let companiesCreated = 0;

        const locations = ["Bangalore", "Hyderabad", "Pune", "Mumbai", "Delhi", "Noida", "Gurgaon", "Chennai", "Kolkata"];
        const jobTypes = ["Full Time", "Part Time", "Contract", "Internship"];

        for (const jobData of jobsData) {
            // Synthesize Data
            const companyName = `${jobData.jobDescriptor} ${jobData.jobArea} Corp`;
            const randomLocation = locations[Math.floor(Math.random() * locations.length)];
            const randomSalary = `${Math.floor(Math.random() * 40 + 5)} LPA`;
            const randomExperience = Math.floor(Math.random() * 8);
            const randomPositions = Math.floor(Math.random() * 10) + 1;
            const randomJobType = jobTypes[Math.floor(Math.random() * jobTypes.length)];

            // A. Handle Company
            let company = await Company.findOne({ name: companyName });

            if (!company) {
                company = await Company.create({
                    name: companyName,
                    description: `A leading company in ${jobData.jobArea}.`,
                    location: randomLocation,
                    userId: adminUser._id
                });
                companiesCreated++;
            }

            // B. Create Job
            await Job.create({
                title: jobData.jobTitle,
                description: `We are looking for a skilled ${jobData.jobTitle} to join our team as a ${jobData.jobType}. You will be working in the ${jobData.jobArea} department. This is a ${jobData.jobDescriptor} role requiring dedication and expertise.`,
                requirements: [jobData.jobArea, jobData.jobDescriptor, "Communication", "Problem Solving"],
                salary: randomSalary,
                experienceLevel: randomExperience,
                location: randomLocation,
                jobType: randomJobType,
                position: randomPositions,
                company: company._id,
                created_by: adminUser._id
            });
            jobsCreated++;
            if (jobsCreated % 100 === 0) console.log(`Processed ${jobsCreated} jobs...`);
        }

        console.log(`\nImport Complete!`);
        console.log(`Total Jobs Created: ${jobsCreated}`);
        console.log(`Total Companies Created: ${companiesCreated}`);

        process.exit();

    } catch (error) {
        console.error("Error importing data:", error);
        process.exit(1);
    }
};

importData();
