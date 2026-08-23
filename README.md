# ⚡ Hardware Rent Site (Multi-Campus Peer-to-Peer Network)

> **Universal Peer-to-Peer Hardware, Sensor & Lab Equipment Rental Platform for Students & Makers across All Colleges.**

---

## 🌐 Live Application
* **Production Deployment:** [https://your-deployment-name.vercel.app](https://your-deployment-name.vercel.app)
* **Platform Name:** Hardware Rent Site

---

## 🌟 Key Features for Public Campus Usage
* **Universal Student Access:** Anyone from any college or university (ADYPU, COEP, MIT-WPU, PICT, IIT Bombay, BITS, VIT, or custom campus email) can sign in and participate.
* **Live Cloud Database (Firestore):** Stores student emails, college IDs, hardware listings, rental orders, custody timelines, escrow balances, and security verification codes in real-time.
* **Email Verification & Escrow Balance:** Users are verified upon signup and credited with an instant ₹2,500 campus escrow deposit to immediately borrow development boards and sensors.
* **Real-time Synchronization:** Hardware items, rental handovers, and community wanted boards sync across all users simultaneously.

---

## 🔑 Instant Demo Profiles (Pre-Seeded)

| Profile / Role | Email | College | Escrow Balance |
| :--- | :--- | :--- | :--- |
| **Aarav Sharma (Student)** | `aarav.sharma@adypu.edu.in` | ADYPU Pune | ₹3,000 |
| **Dr. Rajesh Kulkarni (Lab Head)** | `rajesh.kulkarni@adypu.edu.in` | Central FabLab | ₹15,000 |
| **Priya Verma (Student)** | `priya.verma@coep.ac.in` | COEP Pune | ₹2,200 |

*You can also type your own student email or click "Register Full Campus Profile" to create a new profile stored in the live database.*

---

## 💻 Running Locally

```bash
git clone <YOUR_REPO_URL>
cd <YOUR_REPO_NAME>
npm install
npm run dev
```
Open `http://localhost:3000` in your browser.
