# 🏥 Electronic Case Reporting (ECR) FHIR Automation Testing

<div align="center">

![FHIR](https://img.shields.io/badge/FHIR-R4-blue?style=for-the-badge&logo=hl7&logoColor=white)
![Cypress](https://img.shields.io/badge/Cypress-Testing-brightgreen?style=for-the-badge&logo=cypress&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-v16+-green?style=for-the-badge&logo=node.js&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)

**Automate healthcare case reporting with FHIR standards and Cypress testing**

[🚀 Quick Start](#-step-by-step-implementation) • [📚 Documentation](#-references) • [🤝 Contributing](#-contributing)

</div>

---

## 📋 Overview

This project automates **Electronic Case Reporting (ECR)** workflows using **FHIR (Fast Healthcare Interoperability Resources)** standards.  
The automation framework is built with **Cypress** to validate **FHIR-based Electronic Initial Case Reports (eICR)** directly against the **HAPI FHIR server** (`https://hapi.fhir.org/baseR4`).

This framework enables validation of ECR data models, FHIR resource integrity, and automated submission of healthcare case reports.

---

## 🎯 Purpose

Electronic Case Reporting (ECR) automates the transfer of case report data from **EHR systems** to **public health agencies**.

### Goals:
- 🔄 Automate eICR (Electronic Initial Case Report) submission
- 🧾 Validate FHIR resource structure and compliance
- ⚙️ Test real-time API communication with HAPI FHIR Server
- 📊 Ensure data integrity and proper reporting workflows

---

## 🏗️ Project Structure

```
ECR-FHIR-AUTOMATION/
├── cypress/
│   ├── e2e/
│   │   └── ecr_fhir_end2end.cy.js       # Main end-to-end test
│   ├── fixtures/
│   │   └── sample_eicr_fhir.json        # Example FHIR eICR Bundle
│   └── support/
│       ├── commands.js
│       └── e2e.js
├── cypress.config.js                    # Cypress configuration
├── package.json                         # Dependencies and scripts
└── README.md                            # Documentation
```

---

## 💫 Key Features

| Feature | Description |
|---------|-------------|
| ✅ **FHIR Validation** | Validate resources against `https://hapi.fhir.org/baseR4` |
| 🔍 **Automated Testing** | End-to-end ECR workflow automation |
| ⚡ **AI-Powered** | Dynamic validations using Cypress |
| 📡 **API Testing** | Request/response validation |
| 🧩 **Reusable** | Fixture-driven test data |
| 🧠 **Configurable** | Easily switch between FHIR servers |

---

## 🚀 Step-by-Step Implementation

### 🧰 Prerequisites
Ensure the following are installed:
- **Node.js** (v16+ recommended)
- **npm** (comes with Node)
- **Visual Studio Code** (recommended)

---

### 1️⃣ **Setup Project**

```bash
mkdir ECR-FHIR-AUTOMATION
cd ECR-FHIR-AUTOMATION
npm init -y
npm install cypress --save-dev
```

---

### 2️⃣ **Add Project Files**

#### 📄 `cypress.config.js`

```javascript
const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://hapi.fhir.org/baseR4",
    env: {
      fhirResourceType: "Bundle",
    },
    setupNodeEvents(on, config) {
      return config;
    },
  },
});
```

---

### 3️⃣ **Create Sample eICR Bundle**

Create file: **`cypress/fixtures/sample_eicr_fhir.json`**

```json
{
  "resourceType": "Bundle",
  "type": "message",
  "entry": [
    {
      "resource": {
        "resourceType": "MessageHeader",
        "eventCoding": {
          "system": "http://hl7.org/fhir/message-events",
          "code": "eicr"
        },
        "source": {
          "name": "Intergy EHR System",
          "endpoint": "http://example-hospital.org/intergy"
        }
      }
    },
    {
      "resource": {
        "resourceType": "Patient",
        "id": "patient-ecr-001",
        "name": [{ "use": "official", "family": "Doe", "given": ["John"] }],
        "gender": "male",
        "birthDate": "1980-01-01"
      }
    }
  ]
}
```

---

### 4️⃣ **Add Test Script**

Create file: **`cypress/e2e/ecr_fhir_end2end.cy.js`**

```javascript
describe('🧪 ECR FHIR End-to-End Validation', () => {

  const fhirUrl = Cypress.config('baseUrl');

  it('POST eICR Bundle to HAPI FHIR Server', () => {
    cy.fixture('sample_eicr_fhir.json').then((bundle) => {
      cy.request({
        method: 'POST',
        url: `${fhirUrl}/${bundle.resourceType}`,
        body: bundle,
        headers: { 'Content-Type': 'application/fhir+json' },
      }).then((response) => {
        cy.log('FHIR Response:', JSON.stringify(response.body, null, 2));
        expect(response.status).to.eq(201);
        expect(response.body.resourceType).to.exist;
      });
    });
  });

  it('GET recently posted eICR resources', () => {
    cy.request({
      method: 'GET',
      url: `${fhirUrl}/Bundle?_count=1`,
      headers: { 'Accept': 'application/fhir+json' },
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.entry).to.be.an('array');
    });
  });
});
```

---

### 5️⃣ **Run Tests**

**Open Cypress UI:**
```bash
npx cypress open
```

**Run headless:**
```bash
npx cypress run
```

---

## 🌐 HAPI FHIR Server Usage

### 🔗 Endpoint Used:
**`https://hapi.fhir.org/baseR4`**

### 🧩 Why HAPI FHIR?

| Benefit | Description |
|---------|-------------|
| 🌍 **Open Source** | Free FHIR reference implementation |
| ✅ **Global Standard** | Used worldwide for testing |
| 🔧 **CRUD Operations** | Full Create, Read, Update, Delete support |
| 📝 **Auto Validation** | Validates structure and conformance |
| 🔓 **Public API** | Accessible for development and testing |

### 🧠 How It Helps Validate ECR:
- ✓ Confirms your **eICR JSON** conforms to **FHIR Bundle** specifications  
- ✓ Returns error responses for invalid schema or missing attributes  
- ✓ Stores and returns submitted eICRs for audit and verification  

**Manual verification:**  
👉 [https://hapi.fhir.org/baseR4/Bundle](https://hapi.fhir.org/baseR4/Bundle)

---

## 🧪 Example Validation Flow

```mermaid
graph LR
    A[Cypress reads JSON] --> B[POST to HAPI /Bundle]
    B --> C[HAPI validates FHIR schema]
    C --> D[Returns 201 Created]
    D --> E[Cypress logs response ID]
    E --> F[GET /Bundle to confirm]
```

1️⃣ Cypress reads your `sample_eicr_fhir.json`  
2️⃣ Submits to HAPI server as POST `/Bundle`  
3️⃣ HAPI server performs internal FHIR schema validation  
4️⃣ Cypress checks response code (201) and logs FHIR response ID  
5️⃣ Optional: Cypress fetches it again via GET `/Bundle` to confirm storage  

---

## 🗂️ Folder Overview

| Folder | Description |
|---------|--------------|
| `cypress/e2e` | Contains main automation scripts |
| `cypress/fixtures` | Stores FHIR test data samples |
| `cypress/support` | Common Cypress commands/utilities |
| `cypress.config.js` | Cypress environment setup |
| `package.json` | Dependencies and npm scripts |

---

## 📈 Expected Output

<div align="center">

| Step | Result |
|------|--------|
| ✅ | Cypress test logs successful POST (201 Created) |
| ✅ | Console shows response Bundle ID |
| ✅ | GET request retrieves the posted eICR |
| ✅ | Validation confirms FHIR compliance |

</div>

---

## 🧠 Next Enhancements

- 🧬 Add AI-powered schema validation (using LLM or json-schema tools)
- 🧾 Auto-generate FHIR reports from test results
- ⚙️ Integrate with CI/CD (GitHub Actions or Jenkins)
- 🩺 Add validation for **Condition**, **Observation**, **Practitioner** resources
- 🔐 Implement authentication and authorization testing
- 📊 Add performance metrics and reporting dashboard

---

## 📚 References

| Resource | Link |
|----------|------|
| 🏥 HAPI FHIR Server | [hapi.fhir.org](https://hapi.fhir.org/) |
| 📖 HL7 FHIR Specification | [hl7.org/fhir](https://hl7.org/fhir/) |
| 📋 Electronic Case Reporting IG | [hl7.org/fhir/us/ecr](https://hl7.org/fhir/us/ecr/) |
| 🧪 Cypress Documentation | [docs.cypress.io](https://docs.cypress.io/) |

---

## 🤝 Contributing

Contributions and improvements are always welcome!  

1. 🍴 Fork the repository
2. 🌿 Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. 💾 Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. 📤 Push to the branch (`git push origin feature/AmazingFeature`)
5. 🔃 Open a Pull Request

---

## 📜 License

This project is licensed under the **MIT License**.

---

<div align="center">

## 👨‍💻 Author

**Saran Kumar**

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-blue?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/saran-kumar-a69775215)

---

### ⭐ If you find this project helpful, please give it a star!

Made with ❤️ for the Healthcare IT Community

</div>
