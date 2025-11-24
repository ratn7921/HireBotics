import os
from dotenv import load_dotenv
from langchain_groq import ChatGroq
from langchain_openai import ChatOpenAI
from langchain_community.tools.tavily_search import TavilySearchResults
from langgraph.prebuilt import create_react_agent
from langchain_core.messages import SystemMessage, HumanMessage, AIMessage

load_dotenv()

def get_response_from_ai_agent(llm_id, query, allow_search, system_prompt, provider):
    # Simple keyword check for job-related queries
    job_keywords = [
        "job", "career", "vacancy", "opening", "hiring", "resume", "cv", "interview",
        "salary", "company", "position", "apply", "application", "work", "employment"
    ]
    if not any(word in query.lower() for word in job_keywords):
        return "Go and use ChatGPT, I am designed to answer only job related queries."

    if provider == "Groq":
        llm = ChatGroq(model=llm_id, api_key=os.getenv("GROQ_API_KEY"))
    elif provider == "OpenAI":
        llm = ChatOpenAI(model=llm_id, api_key=os.getenv("OPENAI_API_KEY"))
    else:
        raise ValueError("Invalid provider. Use 'Groq' or 'OpenAI'.")

    tools = [TavilySearchResults(api_key=os.getenv("TAVILY_API_KEY"), max_results=2)] if allow_search else []

    agent = create_react_agent(
        model=llm,
        tools=tools
    )

    state = {
        "messages": [
            SystemMessage(content=system_prompt),
            HumanMessage(content=query)
        ]
    }

    response = agent.invoke(state)
    messages = response.get("messages")
    ai_messages = [m.content for m in messages if isinstance(m, AIMessage)]
    return ai_messages[-1] if ai_messages else "No response generated."
