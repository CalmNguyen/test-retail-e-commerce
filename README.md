🚀 Overview

This is a frontend project built with Next.js + TypeScript, using Axios to communicate with the backend API.
After downloading the source code, simply update the API URL and start the development server.

📥 1. Clone the Project
git clone https://github.com/CalmNguyen/test-retail-e-commerce.git


Navigate into the project folder:

cd test-retail-e-commerce

🔧 2. Update the API Base URL

Open the file:

lib/apiClient.ts


Update this part:

const apiClient = axios.create({
  baseURL: "http://localhost:5288/",  // 👈 Change this to your actual API URL
});


Examples:

baseURL: "https://api.yourdomain.com/"


or:

baseURL: "http://192.168.1.10:5001/"


Note: You can also move this to environment variables using .env.local if needed.

📦 3. Install Dependencies
npm install

▶️ 4. Run the Development Server
npm run dev


The app will start at:

http://localhost:3000
