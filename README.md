# AgroGuard / Fasal Mitra - AI Crop Disease Detection

### 🌱 Transforming Agriculture with Artificial Intelligence

**AgroGuard** (also known as Fasal Mitra) is a modern, AI-powered web application designed to help farmers and agricultural researchers identify crop diseases instantly. By simply uploading a photo of a plant leaf, our deep learning model analyzes the specimen and provides a detailed diagnosis along with recommended remedies.

![AgroGuard Banner](https://images.unsplash.com/photo-1625246333195-58403a7936e3?q=80&w=1920&auto=format&fit=crop)

## ✨ Features

- **🚀 Instant Disease Detection**: Uses a fine-tuned MobileNetV2 model to classify plant diseases with high accuracy.
- **🛡️ Robust Backend**: Built with **FastAPI**, featuring automatic fallback to Mock Mode if heavy ML dependencies are missing.
- **🎨 Modern UI/UX**:
  - **"Fasal Mitra" Aesthetic**: A fresh, agri-tech startup design with split-curve layouts and holographic overlays.
  - **Responsive Design**: Fully optimized for desktop and tablet usage.
  - **Interactive Elements**: Smooth animations using `Framer Motion` and realistic network background effects.
- **💡 Smart Remedies**: Provides actionable advice and treatment recommendations for detected diseases.

## 🛠️ Tech Stack

### Frontend (Client)
- **Framework**: React.js (Vite)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **HTTP Client**: Axios

### Backend (Server)
- **Framework**: FastAPI (Python)
- **ML Engine**: TensorFlow / Hugging Face Transformers
- **Model**: `linkanjarad/mobilenet_v2_1.0_224-plant-disease-identification`
- **Image Processing**: Pillow (PIL)

## 📦 Installation & Setup

### Prerequisites
- **Node.js** (v16+)
- **Python** (v3.9+)

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/agroguard.git
cd agroguard
```

### 2. Backend Setup
Navigate to the server directory and set up the Python environment.

```bash
cd server

# Create a virtual environment
python -m venv venv

# Activate Virtual Environment
# Windows:
.\venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install Dependencies
pip install -r requirements.txt
```

**Running the Server:**
```bash
# Start the FastAPI server on localhost:8000
python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000
```
> *Note: If TensorFlow/Transformers cannot be installed on your device, the server will automatically switch to **Mock Mode**, allowing you to test the UI flow without the ML model.*

### 3. Frontend Setup
Open a new terminal and navigate to the client directory.

```bash
cd client

# Install Node modules
npm install

# Start Development Server
npm run dev
```
The application should now be running at `http://localhost:5173`.

## 📖 Usage

1. Open the web app in your browser.
2. Click on the **"Join Us / Scan Now"** button on the home page.
3. A scanner overlay will appear. Click to **Upload** a clear image of a plant leaf (or drag and drop).
4. Wait for the AI to analyze the pattern.
5. View the **Diagnosis Result**, Confidence Score, and Recommended Remedy.

## 🤝 Contribution

Contributions are welcome! Please fork the repository and submit a pull request for any enhancements or bug fixes.

---

* Empowering Farmers, One Scan at a Time. *
