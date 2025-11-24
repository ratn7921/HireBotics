import multer from "multer";
// const upload = multer({ dest: 'uploads/' });

const storage = multer.memoryStorage();
// router.put('/:id', upload.single('logo'), updateCompany);

export const singleUpload = multer({ storage }).single("file");
export const multiUpload = multer({ storage }).fields([
    { name: 'resume', maxCount: 1 },
    { name: 'profilePhoto', maxCount: 1 }
]);