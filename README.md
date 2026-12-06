# Safety_Rating_System
An AI-Based Safety Rating System that analyzes NCRB crime data to evaluate local-area safety, generate city and district safety scores, and visualize crime patterns through interactive dashboards.
# SafeTravel – AI-Based Safety Rating System for Local Areas

SafeTravel is a web application that helps users explore historical crime information and receive a contextual safety assessment for a selected district and travel situation. It uses preprocessed district-level crime indicators and stored safety categories, then calls Google's Gemini API to assess travel context and generate a safety score, risk category, and practical recommendations.

> **Note:** This is an academic project and its ratings are estimates based on the available historical data and model output. They are not an official safety certification and cannot guarantee that a location is safe. Always verify important travel decisions with reliable local sources and authorities.

## Features

- **District safety assessment:** Select a state and district and provide travel details such as the address or area, travel time, and group composition.
- **Crime-category analysis:** Uses district-level indicators for violent, sexual, property, and fraud-related crime.
- **Personalized AI assessment:** Starts with a base score derived from the district's stored safety category and asks Gemini to assess contextual factors and provide a penalty, reasons, and travel advice.
- **Historical crime insights:** Displays trends for major crime categories using the historical crime dataset.
- **SafeTravel AI chatbot:** Retrieves relevant text from the included NCRB statistics document using Sentence Transformers and FAISS, then uses Gemini to formulate a response.
- **User accounts and role-based access:** Includes standard-user, employee, and administrator workflows with JWT-based authentication.
- **Feedback and field reports:** Users can submit feedback on previous assessments; employees can submit police-station visit reports and crime statistics.
- **Administration dashboard:** Provides tools for managing users, employees, blocked email addresses, reports, and feedback.
- **Map assistance:** Provides map links for locations and nearby services in the results interface.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, JavaScript, Tailwind CSS, Lucide React |
| Backend | Python, Flask, Flask-CORS, REST APIs |
| Machine learning and data processing | scikit-learn, Joblib, Pandas, NumPy |
| Generative AI | Google Gemini API (`gemini-2.5-flash`) |
| Retrieval-based chatbot | Sentence Transformers (`all-MiniLM-L6-v2`), FAISS, PyPDF2 |
| Database and authentication | MongoDB, PyMongo, bcrypt, PyJWT |

## Project Structure

```text
AI-Based-Safety-Rating-System/
│
├── backend/
│   ├── app.py                       # Flask application and API routes
│   ├── predictor.py                 # District safety assessment logic
│   ├── build_vbector_db.py          # Builds the FAISS index from the NCRB PDF
│   ├── requirements.txt             # Python dependencies (see setup note below)
│   ├── data/
│   │   ├── district_safety_clusters_final.csv
│   │   ├── ipc_final_with_population.csv
│   │   └── NCRB_STATS.pdf
│   ├── db/
│   │   ├── ncrb_index.faiss
│   │   └── ncrb_chunks.pkl
│   └── models/
│       ├── kmeans_model.pkl
│       └── random_forest_safety_model.pkl
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/
    │   └── pages/
    ├── package.json
    └── package-lock.json
```

## Prerequisites

Install the following before running the project:

- Python and `pip`
- Node.js and `npm`
- MongoDB running locally, or a MongoDB Atlas connection string
- A Google Gemini API key

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/<your-repository-name>.git
cd <your-repository-name>
```

### 2. Configure and run the backend

Open a terminal in the project root and move to the backend folder:

```bash
cd backend
```

Create and activate a virtual environment.

**Windows (PowerShell):**

```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
```

**macOS / Linux:**

```bash
python3 -m venv venv
source venv/bin/activate
```

Install the dependencies listed in `requirements.txt`:

```bash
pip install -r requirements.txt
```

The supplied `requirements.txt` does not list every package imported by the backend. Install the additional runtime packages as well:

```bash
pip install pymongo bcrypt PyJWT requests numpy faiss-cpu sentence-transformers PyPDF2
```

Create a file named `.env` inside the `backend` folder. Add your own credentials (do not commit this file):

```env
GEMINI_API_KEY=your_gemini_api_key
MONGO_URI=mongodb://localhost:27017/tourist_safety
JWT_SECRET=replace_with_a_long_random_secret
```

If you use MongoDB Atlas, replace `MONGO_URI` with your Atlas connection string. Make sure the MongoDB service or Atlas cluster is reachable before using features that save or retrieve account data.

The project archive includes the FAISS index and its text chunks in `backend/db/`. If these files are missing, build the vector database from the backend folder:

```bash
python build_vbector_db.py
```

This step reads `data/NCRB_STATS.pdf` and creates the vector database. The first run may download the `all-MiniLM-L6-v2` embedding model.

Start the Flask backend:

```bash
python app.py
```

The backend runs at:

```text
http://localhost:5000
```

### 3. Install and run the frontend

Open a **second terminal** in VS Code. From the project root, run:

```bash
cd frontend
npm install
npm start
```

The React development server opens at:

```text
http://localhost:3000
```

Keep both terminal windows running while using the application. The frontend is configured to send API requests to `http://localhost:5000`.

## Environment Variables

| Variable | Description |
|---|---|
| `GEMINI_API_KEY` | API key used for Gemini-powered safety advice and chatbot responses. |
| `MONGO_URI` | MongoDB connection string. |
| `JWT_SECRET` | Secret used to sign and verify authentication tokens. |

Never publish actual API keys, database credentials, passwords, or production secrets in the repository.

## Important Data and Usage Notes

- The backend reads its district safety data and historical crime data from CSV files in `backend/data/`.
- The safety assessment depends on the included dataset and model files, as well as the Gemini API response.
- The chatbot uses the NCRB PDF, a FAISS index, and locally generated text embeddings for retrieval.
- AI-generated police-station suggestions or travel advice may be incomplete or inaccurate. Verify addresses, phone numbers, and emergency information independently before relying on them.
- Check the source, terms, and redistribution permissions for all datasets and documents before publishing them publicly.

## Future Improvements

- Add automated tests for the prediction and authentication APIs.
- Move the frontend API base URL into environment-based configuration for easier deployment.
- Improve dataset documentation by recording source links, coverage years, and preprocessing steps.
- Add deployment configuration and monitoring for hosted environments.

## License

No license is currently specified for this project. Add a `LICENSE` file only after deciding how you want others to use, modify, and distribute the code. Also ensure that third-party datasets and documents have compatible reuse permissions.
