from fastapi import FastAPI, APIRouter, HTTPException, status
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Dict, Any
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / ".env")

# MongoDB connection
mongo_url = os.environ["MONGO_URL"]
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ["DB_NAME"]]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# -----------------------------
# Status check models & routes
# -----------------------------
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")

    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class StatusCheckCreate(BaseModel):
    client_name: str


@api_router.get("/")
async def root() -> Dict[str, str]:
    return {"message": "Hello World"}


@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate) -> StatusCheck:
    status_obj = StatusCheck(**input.model_dump())
    doc = status_obj.model_dump()
    # Store ISO timestamp to keep Mongo representation simple
    doc["timestamp"] = doc["timestamp"].isoformat()
    await db.status_checks.insert_one(doc)
    return status_obj


@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks() -> List[StatusCheck]:
    docs = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    for doc in docs:
        if isinstance(doc.get("timestamp"), str):
            doc["timestamp"] = datetime.fromisoformat(doc["timestamp"])
    return [StatusCheck(**doc) for doc in docs]


# -----------------------------
# Portfolio models & defaults
# -----------------------------
class HeroBase(BaseModel):
    name: str
    title: str
    tagline: str
    primaryCta: str


class Hero(HeroBase):
    model_config = ConfigDict(extra="ignore")

    id: str = Field(default_factory=lambda: str(uuid.uuid4()))


class AboutBase(BaseModel):
    content: str


class About(AboutBase):
    model_config = ConfigDict(extra="ignore")

    id: str = Field(default_factory=lambda: str(uuid.uuid4()))


class SkillsBase(BaseModel):
    categories: Dict[str, List[str]]


class Skills(SkillsBase):
    model_config = ConfigDict(extra="ignore")

    id: str = Field(default_factory=lambda: str(uuid.uuid4()))


class ProjectBase(BaseModel):
    title: str
    description: str
    techStack: List[str] = []
    github: str = ""
    thumbnail: str = ""


class Project(ProjectBase):
    model_config = ConfigDict(extra="ignore")

    id: str = Field(default_factory=lambda: str(uuid.uuid4()))


class ExperienceBase(BaseModel):
    role: str
    company: str
    period: str
    bullets: List[str] = []


class Experience(ExperienceBase):
    model_config = ConfigDict(extra="ignore")

    id: str = Field(default_factory=lambda: str(uuid.uuid4()))


class PortfolioAggregate(BaseModel):
    hero: Hero
    about: About
    skills: Skills
    projects: List[Project]
    experience: List[Experience]


DEFAULT_HERO: Dict[str, Any] = {
    "id": str(uuid.uuid4()),
    "name": "John Wilken",
    "title": "Data Scientist & Machine Learning Enthusiast",
    "tagline": "I build machine learning and NLP solutions using real-world datasets.",
    "primaryCta": "View Projects",
}

DEFAULT_ABOUT: Dict[str, Any] = {
    "id": str(uuid.uuid4()),
    "content": (
        "I am a Data Scientist with a background in Computer Science from Universitas Lampung. "
        "I specialize in Machine Learning, NLP, embeddings-based semantic search, data analytics, "
        "and data engineering workflows. I have hands-on experience working with large-scale "
        "government datasets during my internship at BPS, building semantic search modules, "
        "forecasting models, and rule-based text processing tools. I am actively looking for "
        "Data Scientist, ML Engineer, or NLP Engineer roles."
    ),
}

DEFAULT_SKILLS: Dict[str, Any] = {
    "id": str(uuid.uuid4()),
    "categories": {
        "Machine Learning & NLP": [
            "BERT",
            "RoBERTa",
            "FastText",
            "ANN",
            "Decision Tree",
            "Feature Engineering",
            "Cosine Similarity Search",
            "Embeddings",
        ],
        "Data Stack": [
            "Python",
            "Pandas",
            "NumPy",
            "PySpark",
            "Scikit-learn",
            "Matplotlib",
        ],
        "Tools": ["Git", "VSCode", "Jupyter Notebook"],
    },
}

DEFAULT_PROJECTS: List[Dict[str, Any]] = [
    {
        "id": str(uuid.uuid4()),
        "title": "Semantic Search KBKI/KBLI",
        "description": (
            "Embeddings-based semantic search system for KBKI/KBLI codes, enabling robust "
            "text-to-code matching on government datasets."
        ),
        "techStack": ["BERT", "RoBERTa", "FastText", "PySpark", "Cosine Similarity"],
        "github": "https://github.com/placeholder/semantic-search-kbki-kbli",
        "thumbnail": "Semantic search for KBKI/KBLI codes",
    },
    {
        "id": str(uuid.uuid4()),
        "title": "Pajak Forecasting (Decision Tree & ANN)",
        "description": (
            "Forecasting annual tax data with Decision Tree and ANN models, evaluated using "
            "RMSE and cross-validation."
        ),
        "techStack": ["Python", "Scikit-learn", "ANN", "Decision Tree", "Pandas"],
        "github": "https://github.com/placeholder/pajak-forecasting",
        "thumbnail": "Forecasting pajak data with ML models",
    },
    {
        "id": str(uuid.uuid4()),
        "title": "Automatic Code Module (IPAS BPS)",
        "description": (
            "NLP pipelines to automatically suggest classification codes in IPAS BPS using "
            "embeddings and rule-based logic."
        ),
        "techStack": ["PySpark", "NLP", "Embeddings", "Evaluation Metrics"],
        "github": "https://github.com/placeholder/automatic-code-module-ipas-bps",
        "thumbnail": "Automatic code suggestions for IPAS BPS",
    },
    {
        "id": str(uuid.uuid4()),
        "title": "Rule-Based Document Extraction",
        "description": (
            "Regex and rule-based toolkit for cleaning, filtering, and extracting structured "
            "information from raw documents."
        ),
        "techStack": ["Regex", "Python", "Data Cleaning"],
        "github": "https://github.com/placeholder/rule-based-document-extraction",
        "thumbnail": "Rule-based toolkit for document extraction",
    },
]

DEFAULT_EXPERIENCE: List[Dict[str, Any]] = [
    {
        "id": str(uuid.uuid4()),
        "role": "Data Science Intern",
        "company": "BPS (IPAS Project)",
        "period": "Internship",
        "bullets": [
            "Built semantic search module for government datasets.",
            "Developed embedding pipelines using BERT/RoBERTa.",
            "Evaluated NLP models and fine-tuned search quality.",
        ],
    },
    {
        "id": str(uuid.uuid4()),
        "role": "Assistant Lecturer",
        "company": "Universitas Lampung",
        "period": "Part-time",
        "bullets": [
            "Taught Machine Learning & AI fundamentals.",
            "Guided Python text processing and NLP sessions.",
            "Mentored students on applied ML projects.",
        ],
    },
]


async def _get_or_seed_single(collection_name: str, default_doc: Dict[str, Any]) -> Dict[str, Any]:
    collection = db[collection_name]
    doc = await collection.find_one({}, {"_id": 0})
    if not doc:
        await collection.insert_one(default_doc)
        doc = default_doc
    return doc


async def _get_or_seed_many(collection_name: str, default_docs: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
    collection = db[collection_name]
    docs = await collection.find({}, {"_id": 0}).to_list(1000)
    if not docs:
        if default_docs:
            await collection.insert_many(default_docs)
            docs = default_docs
    return docs


# -----------------------------
# Portfolio aggregate endpoint
# -----------------------------
@api_router.get("/portfolio", response_model=PortfolioAggregate)
async def get_portfolio() -> PortfolioAggregate:
    hero_doc = await _get_or_seed_single("hero", DEFAULT_HERO)
    about_doc = await _get_or_seed_single("about", DEFAULT_ABOUT)
    skills_doc = await _get_or_seed_single("skills", DEFAULT_SKILLS)
    project_docs = await _get_or_seed_many("projects", DEFAULT_PROJECTS)
    experience_docs = await _get_or_seed_many("experience", DEFAULT_EXPERIENCE)

    return PortfolioAggregate(
        hero=Hero(**hero_doc),
        about=About(**about_doc),
        skills=Skills(**skills_doc),
        projects=[Project(**p) for p in project_docs],
        experience=[Experience(**e) for e in experience_docs],
    )


# -----------------------------
# Hero / About / Skills
# -----------------------------
@api_router.get("/hero", response_model=Hero)
async def get_hero() -> Hero:
    doc = await _get_or_seed_single("hero", DEFAULT_HERO)
    return Hero(**doc)


@api_router.put("/hero", response_model=Hero)
async def update_hero(payload: HeroBase) -> Hero:
    collection = db["hero"]
    existing = await collection.find_one({}, {"_id": 0})
    hero_id = existing.get("id") if existing else str(uuid.uuid4())
    doc = {"id": hero_id, **payload.model_dump()}
    await collection.update_one({"id": hero_id}, {"$set": doc}, upsert=True)
    return Hero(**doc)


@api_router.get("/about", response_model=About)
async def get_about() -> About:
    doc = await _get_or_seed_single("about", DEFAULT_ABOUT)
    return About(**doc)


@api_router.put("/about", response_model=About)
async def update_about(payload: AboutBase) -> About:
    collection = db["about"]
    existing = await collection.find_one({}, {"_id": 0})
    about_id = existing.get("id") if existing else str(uuid.uuid4())
    doc = {"id": about_id, **payload.model_dump()}
    await collection.update_one({"id": about_id}, {"$set": doc}, upsert=True)
    return About(**doc)


@api_router.get("/skills", response_model=Skills)
async def get_skills() -> Skills:
    doc = await _get_or_seed_single("skills", DEFAULT_SKILLS)
    return Skills(**doc)


@api_router.put("/skills", response_model=Skills)
async def update_skills(payload: SkillsBase) -> Skills:
    collection = db["skills"]
    existing = await collection.find_one({}, {"_id": 0})
    skills_id = existing.get("id") if existing else str(uuid.uuid4())
    doc = {"id": skills_id, **payload.model_dump()}
    await collection.update_one({"id": skills_id}, {"$set": doc}, upsert=True)
    return Skills(**doc)


# -----------------------------
# Projects CRUD
# -----------------------------
@api_router.get("/projects", response_model=List[Project])
async def get_projects() -> List[Project]:
    docs = await _get_or_seed_many("projects", DEFAULT_PROJECTS)
    return [Project(**p) for p in docs]


@api_router.post("/projects", response_model=Project, status_code=status.HTTP_201_CREATED)
async def create_project(payload: ProjectBase) -> Project:
    collection = db["projects"]
    project = Project(**payload.model_dump())
    await collection.insert_one(project.model_dump())
    return project


@api_router.put("/projects/{project_id}", response_model=Project)
async def update_project(project_id: str, payload: ProjectBase) -> Project:
    collection = db["projects"]
    updated = await collection.find_one_and_update(
        {"id": project_id},
        {"$set": {"id": project_id, **payload.model_dump()}},
        return_document=True,
        projection={"_id": 0},
    )
    if not updated:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Project not found")
    return Project(**updated)


@api_router.delete("/projects/{project_id}")
async def delete_project(project_id: str) -> Dict[str, bool]:
    collection = db["projects"]
    result = await collection.delete_one({"id": project_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Project not found")
    return {"success": True}


# -----------------------------
# Experience CRUD
# -----------------------------
@api_router.get("/experience", response_model=List[Experience])
async def get_experience() -> List[Experience]:
    docs = await _get_or_seed_many("experience", DEFAULT_EXPERIENCE)
    return [Experience(**e) for e in docs]


@api_router.post("/experience", response_model=Experience, status_code=status.HTTP_201_CREATED)
async def create_experience(payload: ExperienceBase) -> Experience:
    collection = db["experience"]
    exp = Experience(**payload.model_dump())
    await collection.insert_one(exp.model_dump())
    return exp


@api_router.put("/experience/{exp_id}", response_model=Experience)
async def update_experience(exp_id: str, payload: ExperienceBase) -> Experience:
    collection = db["experience"]
    updated = await collection.find_one_and_update(
        {"id": exp_id},
        {"$set": {"id": exp_id, **payload.model_dump()}},
        return_document=True,
        projection={"_id": 0},
    )
    if not updated:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Experience not found")
    return Experience(**updated)


@api_router.delete("/experience/{exp_id}")
async def delete_experience(exp_id: str) -> Dict[str, bool]:
    collection = db["experience"]
    result = await collection.delete_one({"id": exp_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Experience not found")
    return {"success": True}


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get("CORS_ORIGINS", "*").split(","),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
)
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client() -> None:
    client.close()
