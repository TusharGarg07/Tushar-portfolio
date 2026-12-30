export const projects = {
  "1": {
    "label": "01",
    "type": "ENVIRONMENTAL HEALTH",
    "name": "VERITAS",
    "demo": "https://veritas-ai-system.onrender.com/",
    "accent": "#79e2b0",
    "text": "Environmental risk intelligence that makes sensor measurements and model outputs easier to interpret.",
    "nodes": [
      "Sensor data",
      "Risk model",
      "Explainable report"
    ],
    "detail": "translate environmental measurements into an interpretable risk report. This is a research demo, not a clinical tool."
  },
  "2": {
    "label": "02",
    "type": "FACTORY INSPECTION",
    "name": "ZenKensa",
    "demo": "https://zenkensa-ai.onrender.com",
    "accent": "#e9ad70",
    "text": "An AI-assisted surface inspection project, connecting model findings with human review.",
    "nodes": [
      "Surface image",
      "Model finding",
      "Human review"
    ],
    "detail": "show image inspection results and keep uncertain findings visible for review."
  },
  "3": {
    "label": "03",
    "type": "RESEARCH DATA WORKFLOW",
    "name": "DataFlowX",
    "demo": "https://data-flow-x-gamma.vercel.app",
    "accent": "#7de6fd",
    "text": "A full-stack workspace for datasets and asynchronous job submission and progress tracking.",
    "nodes": [
      "Dataset",
      "Background job",
      "Status tracking"
    ],
    "detail": "Built around dataset ownership, background job processing and admin monitoring. The compute steps are simulated in the project."
  },
  "4": {
    "label": "PH",
    "type": "ENTERPRISE SYSTEMS · PENTHOUSE",
    "name": "FinKizuna ERP",
    "demo": "https://fin-kizuna-erp-i5o9.vercel.app/",
    "accent": "#f1cf86",
    "text": "A Japanese expense workflow bringing receipt submission, permissions and approval decisions into one system.",
    "nodes": [
      "Receipt submitted",
      "Reviewer checks",
      "Approval outcome"
    ],
    "detail": "employees submit expenses, reviewers make decisions, and permission boundaries keep the approval process controlled."
  }
};
export const cases = {
  "FinKizuna ERP": {
    "problem": "Expense processing needs a clear submission and approval path, with different responsibilities for employees and reviewers.",
    "approach": "A bilingual expense workflow that connects submission, review and approval while protecting permission boundaries.",
    "stack": [
      "FastAPI",
      "PostgreSQL",
      "React",
      "TypeScript",
      "Docker",
      "AWS",
      "CI/CD"
    ],
    "roles": [
      [
        "React + TypeScript",
        "Typed, maintainable interfaces make complex business interactions easier to understand."
      ],
      [
        "FastAPI",
        "A structured API framework supports validation and consistent service boundaries."
      ],
      [
        "PostgreSQL",
        "Relational consistency matters when business records and decisions must remain dependable."
      ],
      [
        "Docker / cloud",
        "Reproducible environments make delivery and maintenance more predictable."
      ]
    ],
    "steps": [
      [
        "Submit receipt",
        "A public or sanitized expense screen, with sample data only."
      ],
      [
        "Review",
        "A sanitized review interface, without real records or internal access details."
      ],
      [
        "Approval outcome",
        "A public-facing status or demonstration result."
      ]
    ],
    "decisions": [
      [
        "Separate permissions",
        "Submitting and approving an expense are different responsibilities. Role checks preserve that boundary."
      ],
      [
        "Track the workflow",
        "Represent each expense with its current status so users can understand what happens next."
      ]
    ]
  },
  "DataFlowX": {
    "problem": "Research datasets and background jobs need an accountable workspace so users can submit work and track its progress.",
    "approach": "A secure full-stack platform connecting dataset ownership, asynchronous jobs and progress monitoring. Compute execution is simulated.",
    "stack": [
      "Java 21",
      "Spring Boot",
      "PostgreSQL",
      "React",
      "TypeScript",
      "JWT",
      "Docker"
    ],
    "roles": [
      [
        "Java 21 / Spring Boot",
        "A typed backend framework makes complex workflows maintainable and supports asynchronous work."
      ],
      [
        "PostgreSQL",
        "Relational integrity helps preserve consistency across related records."
      ],
      [
        "React / TypeScript",
        "Typed UI components make application state easier to reason about."
      ],
      [
        "JWT / Docker",
        "Authentication and reproducible environments are core engineering concerns."
      ]
    ],
    "steps": [
      [
        "Choose a dataset",
        "An authorized user selects a dataset in the workspace."
      ],
      [
        "Submit job",
        "The system creates a background job and returns its status."
      ],
      [
        "Track progress",
        "Users monitor the job lifecycle; admins can monitor jobs."
      ]
    ],
    "decisions": [
      [
        "Keep jobs asynchronous",
        "A long-running job should not block an ordinary API request."
      ],
      [
        "Enforce dataset ownership",
        "Authorization is based on who is entitled to read or use a dataset, not just who knows its ID."
      ]
    ]
  },
  "ZenKensa": {
    "problem": "Manual surface inspection needs support when defects are difficult to spot consistently.",
    "approach": "A computer-vision inspection demo connecting an image with model findings and a review workflow.",
    "stack": [
      "Python",
      "TensorFlow Lite",
      "Computer Vision",
      "FastAPI"
    ],
    "roles": [
      [
        "Python",
        "Python provides a strong ecosystem for image analysis and experimentation."
      ],
      [
        "TensorFlow Lite",
        "A lightweight inference toolkit is suitable when efficiency matters."
      ],
      [
        "FastAPI",
        "A clear API boundary helps present model outputs consistently."
      ],
      [
        "Computer Vision",
        "Visual feature recognition supports consistent inspection evidence."
      ]
    ],
    "steps": [
      [
        "Input image",
        "Provide a sample surface image."
      ],
      [
        "Inspect",
        "Run model-assisted defect detection."
      ],
      [
        "Review result",
        "Inspect the finding in context before acting."
      ]
    ],
    "decisions": [
      [
        "Human-readable results",
        "Make the model finding visible so it can be interpreted."
      ],
      [
        "Avoid overclaiming certainty",
        "Treat AI-assisted findings as evidence for review, not unquestionable decisions."
      ]
    ]
  },
  "VERITAS": {
    "problem": "Environmental measurements can be hard to interpret when considered separately.",
    "approach": "An environmental intelligence demo that combines readings, model outputs and explainable reporting. Not a clinical tool.",
    "stack": [
      "Python",
      "FastAPI",
      "XGBoost",
      "SHAP",
      "Pandas",
      "Docker"
    ],
    "roles": [
      [
        "Python / Pandas",
        "Structured data processing helps make environmental measurements usable."
      ],
      [
        "XGBoost",
        "Tree-based models can capture relationships in structured data."
      ],
      [
        "SHAP",
        "Explainability helps people understand the factors behind a model output."
      ],
      [
        "FastAPI / Docker",
        "Consistent APIs and reproducible environments make a research demo easier to operate."
      ]
    ],
    "steps": [
      [
        "Read measurements",
        "Prepare environmental sensor readings."
      ],
      [
        "Estimate risk",
        "Combine measurements in a model."
      ],
      [
        "Interpret signals",
        "Review the explanation and reported result."
      ]
    ],
    "decisions": [
      [
        "Explain the output",
        "Show factors that contribute to model results instead of just returning a risk value."
      ],
      [
        "Clear scope",
        "Present it as a research demonstration, not a diagnosis or medical recommendation."
      ]
    ]
  }
};
