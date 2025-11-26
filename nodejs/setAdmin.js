// setAdmin.js
import admin from "firebase-admin";
import serviceAccount from "./shopco-f32d7-firebase-adminsdk-fbsvc-565d35da5e.json" assert { type: "json" };

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const uid = "0rHZghUcdGW4OlkfXSsJ4OTlXmy1"; // replace this with your admin user UID

// admin
//   .auth()
//   .setCustomUserClaims(uid, { admin: true })
//   .then(() => {
//     console.log("✅ Admin claim added successfully!");
//     process.exit(0);
//   })
//   .catch((error) => {
//     console.error("❌ Error setting admin claim:", error);
//   });
async function setAdminClaim() {
  await admin.auth().setCustomUserClaims(uid, { admin: true });
  console.log("✅ Admin claim added successfully!");
}

setAdminClaim();  