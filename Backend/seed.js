const bcrypt = require("bcryptjs");
const Admin = require("./models/admin");
const Doctor = require("./models/Doctor");
const Nurse = require("./models/Nurse");
const Profile = require("./models/profile");
const Inquiry = require("./models/inquiry");
const Appointment = require("./models/Appointment");
const CheckedInAppointment = require("./models/CheckedInAppointment");
const Lab = require("./models/lab");
const Reservation = require("./models/reservation");
const MedicineIn = require("./models/medicineIn");
const Medicine = require("./models/medicines");
const Request = require("./models/requests");
const Prescription = require("./models/prescription");
const PaymentModel = require("./models/paymentModel");

function daysOffset(offset) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d;
}

function isoDateOffset(offset) {
  return daysOffset(offset).toISOString().split("T")[0];
}

async function seedDatabase() {
  // 1. Default Admin account
  if ((await Admin.countDocuments()) === 0) {
    await Admin.create({
      userName: "admin",
      password: bcrypt.hashSync("admin123", 10),
    });
    console.log("Seeded default admin account -> username: admin / password: admin123");
  }

  // 2. Doctors (20 records)
  const doctorData = [
    { docName: "Dr. Chandani Kirihena", docID: 1001, age: 38, specialization: "Veterinary Surgeon", experience: 12, salary: 195000 },
    { docName: "Dr. Nimal Perera", docID: 1002, age: 34, specialization: "Pet Dermatology", experience: 8, salary: 155000 },
    { docName: "Dr. Ruwan Silva", docID: 1003, age: 42, specialization: "Canine Cardiology", experience: 15, salary: 210000 },
    { docName: "Dr. Malini Fernando", docID: 1004, age: 31, specialization: "Feline Internal Medicine", experience: 6, salary: 145000 },
    { docName: "Dr. Kasun Jayasinghe", docID: 1005, age: 36, specialization: "Orthopedic Surgery", experience: 10, salary: 185000 },
    { docName: "Dr. Dilhani Wijesekera", docID: 1006, age: 29, specialization: "Veterinary Dentistry", experience: 5, salary: 135000 },
    { docName: "Dr. Sampath Gunasekara", docID: 1007, age: 45, specialization: "Emergency & Critical Care", experience: 18, salary: 225000 },
    { docName: "Dr. Nadeesha Rajapaksa", docID: 1008, age: 33, specialization: "Avian & Exotic Pets", experience: 7, salary: 150000 },
    { docName: "Dr. Tharindu Wickramasinghe", docID: 1009, age: 35, specialization: "Ophthalmology", experience: 9, salary: 168000 },
    { docName: "Dr. Hansini Senanayake", docID: 1010, age: 30, specialization: "Preventive Care & Vaccines", experience: 5, salary: 132000 },
    { docName: "Dr. Chamara Bandara", docID: 1011, age: 40, specialization: "Diagnostic Imaging", experience: 13, salary: 190000 },
    { docName: "Dr. Ishara De Zoysa", docID: 1012, age: 32, specialization: "Pet Nutrition", experience: 6, salary: 140000 },
    { docName: "Dr. Pradeep Karunarathna", docID: 1013, age: 44, specialization: "Veterinary Oncology", experience: 16, salary: 215000 },
    { docName: "Dr. Sachini Rathnayake", docID: 1014, age: 28, specialization: "Small Animal General", experience: 4, salary: 125000 },
    { docName: "Dr. Gayan Dissanayake", docID: 1015, age: 37, specialization: "Neurology", experience: 11, salary: 182000 },
    { docName: "Dr. Menaka Herath", docID: 1016, age: 39, specialization: "Anesthesiology", experience: 13, salary: 188000 },
    { docName: "Dr. Lakmal Jayawardena", docID: 1017, age: 34, specialization: "Physical Rehabilitation", experience: 8, salary: 152000 },
    { docName: "Dr. Anuththara Peiris", docID: 1018, age: 31, specialization: "Clinical Pathology", experience: 6, salary: 148000 },
    { docName: "Dr. Nuwan Kumara", docID: 1019, age: 41, specialization: "Soft Tissue Surgery", experience: 14, salary: 202000 },
    { docName: "Dr. Pavithra Mendis", docID: 1020, age: 33, specialization: "Behavioral Medicine", experience: 7, salary: 146000 },
  ];

  const docCount = await Doctor.countDocuments();
  if (docCount < 20) {
    if (docCount <= 2) await Doctor.deleteMany({});
    const hashed = bcrypt.hashSync("doctor123", 10);
    const existingIds = new Set((await Doctor.find({}, "docID")).map((d) => d.docID));
    const toInsert = doctorData
      .filter((d) => !existingIds.has(d.docID))
      .map((d) => ({ ...d, password: hashed }));
    if (toInsert.length) await Doctor.insertMany(toInsert);
    console.log("Seeded 20 doctors.");
  }

  // 3. Nurses (20 records)
  const nurseData = [
    { nurseName: "Kavindi Silva", nId: "N001", nAge: 26, workEx: 4, gender: "Female", nSalary: 68000 },
    { nurseName: "Kasun Fernando", nId: "N002", nAge: 29, workEx: 5, gender: "Male", nSalary: 72000 },
    { nurseName: "Thilini Perera", nId: "N003", nAge: 25, workEx: 3, gender: "Female", nSalary: 62000 },
    { nurseName: "Dinesh Kumara", nId: "N004", nAge: 31, workEx: 7, gender: "Male", nSalary: 78000 },
    { nurseName: "Sanduni Jayaweera", nId: "N005", nAge: 27, workEx: 4, gender: "Female", nSalary: 66000 },
    { nurseName: "Chathura Bandara", nId: "N006", nAge: 30, workEx: 6, gender: "Male", nSalary: 74000 },
    { nurseName: "Nethmi Rajapaksha", nId: "N007", nAge: 24, workEx: 2, gender: "Female", nSalary: 58000 },
    { nurseName: "Sahan Wickrama", nId: "N008", nAge: 28, workEx: 5, gender: "Male", nSalary: 70000 },
    { nurseName: "Hiruni Wijesinghe", nId: "N009", nAge: 26, workEx: 3, gender: "Female", nSalary: 63000 },
    { nurseName: "Ashen Gunathilake", nId: "N010", nAge: 32, workEx: 8, gender: "Male", nSalary: 82000 },
    { nurseName: "Piumi Senavirathne", nId: "N011", nAge: 27, workEx: 4, gender: "Female", nSalary: 67000 },
    { nurseName: "Lahiru Madushanka", nId: "N012", nAge: 29, workEx: 6, gender: "Male", nSalary: 75000 },
    { nurseName: "Oshadi Karunaratne", nId: "N013", nAge: 25, workEx: 3, gender: "Female", nSalary: 61000 },
    { nurseName: "Roshan Abeysekara", nId: "N014", nAge: 33, workEx: 9, gender: "Male", nSalary: 85000 },
    { nurseName: "Madushi Samarasinghe", nId: "N015", nAge: 28, workEx: 5, gender: "Female", nSalary: 71000 },
    { nurseName: "Isuru Rathnayake", nId: "N016", nAge: 26, workEx: 3, gender: "Male", nSalary: 64000 },
    { nurseName: "Chamodhi Herath", nId: "N017", nAge: 24, workEx: 2, gender: "Female", nSalary: 59000 },
    { nurseName: "Janith Mendis", nId: "N018", nAge: 30, workEx: 6, gender: "Male", nSalary: 76000 },
    { nurseName: "Hashini Gamage", nId: "N019", nAge: 27, workEx: 4, gender: "Female", nSalary: 68000 },
    { nurseName: "Supun De Silva", nId: "N020", nAge: 31, workEx: 7, gender: "Male", nSalary: 79000 },
  ];

  const nurseCount = await Nurse.countDocuments();
  if (nurseCount < 20) {
    if (nurseCount <= 2) await Nurse.deleteMany({});
    const existingNIds = new Set((await Nurse.find({}, "nId")).map((n) => n.nId));
    const toInsert = nurseData.filter((n) => !existingNIds.has(n.nId));
    if (toInsert.length) await Nurse.insertMany(toInsert);
    console.log("Seeded 20 nurses.");
  }

  // 4. Pet Profiles (20 records)
  const profileData = [
    { pet_owner_name: "Amal Jayawardena", phone_number: "0771234567", email_address: "amal@example.com", address: "42 Galle Road, Dehiwala", pet_name: "Buddy", pet_age: "3 years", pet_Type: "Dog", breed: "Golden Retriever", gender: "Male", pet_Status: "Healthy", last_Vaccinate_Date: daysOffset(-60) },
    { pet_owner_name: "Dilini Bandara", phone_number: "0719876543", email_address: "dilini@example.com", address: "18 Kandy Road, Malabe", pet_name: "Luna", pet_age: "2 years", pet_Type: "Cat", breed: "Persian", gender: "Female", pet_Status: "Under observation", last_Vaccinate_Date: daysOffset(-45) },
    { pet_owner_name: "Nuwan Perera", phone_number: "0772345678", email_address: "nuwan.p@example.com", address: "105 High Level Rd, Nugegoda", pet_name: "Max", pet_age: "4 years", pet_Type: "Dog", breed: "German Shepherd", gender: "Male", pet_Status: "Healthy", last_Vaccinate_Date: daysOffset(-30) },
    { pet_owner_name: "Shashika Silva", phone_number: "0763456789", email_address: "shashika@example.com", address: "27 Nawala Road, Rajagiriya", pet_name: "Milo", pet_age: "1 year", pet_Type: "Cat", breed: "Siamese", gender: "Male", pet_Status: "Vaccination due", last_Vaccinate_Date: daysOffset(-180) },
    { pet_owner_name: "Ravindu Fernando", phone_number: "0704567890", email_address: "ravindu@example.com", address: "64 Baseline Road, Colombo 08", pet_name: "Rocky", pet_age: "5 years", pet_Type: "Dog", breed: "Labrador", gender: "Male", pet_Status: "Recovering", last_Vaccinate_Date: daysOffset(-90) },
    { pet_owner_name: "Hasini Wijesekera", phone_number: "0715678901", email_address: "hasini@example.com", address: "90 Marine Drive, Wellawatte", pet_name: "Bella", pet_age: "2 years", pet_Type: "Dog", breed: "Pomeranian", gender: "Female", pet_Status: "Healthy", last_Vaccinate_Date: daysOffset(-40) },
    { pet_owner_name: "Chathuranga Dias", phone_number: "0776789012", email_address: "chathuranga@example.com", address: "15 Temple Road, Maharagama", pet_name: "Coco", pet_age: "3 years", pet_Type: "Rabbit", breed: "Holland Lop", gender: "Female", pet_Status: "Healthy", last_Vaccinate_Date: daysOffset(-75) },
    { pet_owner_name: "Anushka Senanayake", phone_number: "0757890123", email_address: "anushka.s@example.com", address: "212 Duplication Rd, Colombo 04", pet_name: "Charlie", pet_age: "6 years", pet_Type: "Dog", breed: "Beagle", gender: "Male", pet_Status: "Dental checkup", last_Vaccinate_Date: daysOffset(-110) },
    { pet_owner_name: "Tharaka Gunasekara", phone_number: "0728901234", email_address: "tharaka@example.com", address: "55 Lake Drive, Battaramulla", pet_name: "Cleo", pet_age: "4 years", pet_Type: "Cat", breed: "British Shorthair", gender: "Female", pet_Status: "Healthy", last_Vaccinate_Date: daysOffset(-50) },
    { pet_owner_name: "Nadeeka Herath", phone_number: "0789012345", email_address: "nadeeka@example.com", address: "88 Negombo Road, Wattala", pet_name: "Bruno", pet_age: "3 years", pet_Type: "Dog", breed: "Rottweiler", gender: "Male", pet_Status: "Active treatment", last_Vaccinate_Date: daysOffset(-25) },
    { pet_owner_name: "Sajith Wickrama", phone_number: "0771122334", email_address: "sajith@example.com", address: "31 Havelock Road, Colombo 05", pet_name: "Daisy", pet_age: "2 years", pet_Type: "Dog", breed: "Shih Tzu", gender: "Female", pet_Status: "Healthy", last_Vaccinate_Date: daysOffset(-70) },
    { pet_owner_name: "Malsha Kumari", phone_number: "0712233445", email_address: "malsha@example.com", address: "74 Kotte Road, Ethul Kotte", pet_name: "Simba", pet_age: "1 year", pet_Type: "Cat", breed: "Maine Coon", gender: "Male", pet_Status: "Healthy", last_Vaccinate_Date: daysOffset(-20) },
    { pet_owner_name: "Dhanushka Peiris", phone_number: "0763344556", email_address: "dhanushka@example.com", address: "120 Galle Road, Moratuwa", pet_name: "Oscar", pet_age: "5 years", pet_Type: "Dog", breed: "Dachshund", gender: "Male", pet_Status: "Follow-up needed", last_Vaccinate_Date: daysOffset(-130) },
    { pet_owner_name: "Gayani Rajapaksa", phone_number: "0704455667", email_address: "gayani@example.com", address: "49 Barnes Place, Colombo 07", pet_name: "Kiwi", pet_age: "2 years", pet_Type: "Bird", breed: "Cockatiel", gender: "Female", pet_Status: "Healthy", last_Vaccinate_Date: daysOffset(-85) },
    { pet_owner_name: "Prasanna Gamage", phone_number: "0715566778", email_address: "prasanna@example.com", address: "14 Station Road, Mount Lavinia", pet_name: "Duke", pet_age: "4 years", pet_Type: "Dog", breed: "Boxer", gender: "Male", pet_Status: "Healthy", last_Vaccinate_Date: daysOffset(-55) },
    { pet_owner_name: "Sandamali De Silva", phone_number: "0776677889", email_address: "sandamali@example.com", address: "63 Parliament Rd, Pelawatta", pet_name: "Nala", pet_age: "3 years", pet_Type: "Cat", breed: "Ragdoll", gender: "Female", pet_Status: "Skin allergy", last_Vaccinate_Date: daysOffset(-95) },
    { pet_owner_name: "Eranga Jayasuriya", phone_number: "0757788990", email_address: "eranga@example.com", address: "19 Hill Street, Dehiwala", pet_name: "Zeus", pet_age: "2 years", pet_Type: "Dog", breed: "Siberian Husky", gender: "Male", pet_Status: "Healthy", last_Vaccinate_Date: daysOffset(-35) },
    { pet_owner_name: "Nipuni Amarasinghe", phone_number: "0728899001", email_address: "nipuni@example.com", address: "82 Cotta Road, Borella", pet_name: "Mochi", pet_age: "1 year", pet_Type: "Cat", breed: "Scottish Fold", gender: "Female", pet_Status: "Healthy", last_Vaccinate_Date: daysOffset(-15) },
    { pet_owner_name: "Chaminda Liyanage", phone_number: "0789900112", email_address: "chaminda@example.com", address: "37 Pannipitiya Rd, Thalawathugoda", pet_name: "Teddy", pet_age: "6 years", pet_Type: "Dog", breed: "Poodle", gender: "Male", pet_Status: "Senior care", last_Vaccinate_Date: daysOffset(-100) },
    { pet_owner_name: "Upeksha Rathnayake", phone_number: "0770011223", email_address: "upeksha@example.com", address: "51 Flower Road, Colombo 03", pet_name: "Ruby", pet_age: "3 years", pet_Type: "Dog", breed: "Cocker Spaniel", gender: "Female", pet_Status: "Healthy", last_Vaccinate_Date: daysOffset(-48) },
  ];

  const profileCount = await Profile.countDocuments();
  let profiles;
  if (profileCount < 20) {
    if (profileCount <= 2) await Profile.deleteMany({});
    const existingEmails = new Set((await Profile.find({}, "email_address")).map((p) => p.email_address));
    const toInsert = profileData.filter((p) => !existingEmails.has(p.email_address));
    if (toInsert.length) await Profile.insertMany(toInsert);
    console.log("Seeded 20 pet profiles.");
  }
  profiles = await Profile.find().limit(20);

  // 5. Inquiries (20 records)
  const inquiryMessages = [
    "Requesting follow-up vaccination schedule for next month.",
    "Pet has reduced appetite since yesterday evening — please advise.",
    "Need pricing details for full dental scaling and polishing.",
    "Asking whether anti-tick chewables are available at the pharmacy.",
    "Can we reschedule our Friday morning visit to Saturday?",
    "Noticed mild skin redness around paws after outdoor walk.",
    "Requesting a copy of the rabies vaccination certificate for travel.",
    "Looking for post-surgery diet recommendations for recovery.",
    "Do you offer weekend grooming and nail trimming sessions?",
    "Pet sneezed several times today — should we come for a checkup?",
    "Confirming fasting hours required before blood chemistry testing.",
    "Inquiring about microchipping registration fees and availability.",
    "Need refill approval for prescribed ear drops.",
    "Pet is limping slightly on right hind leg after jumping.",
    "Asking for recommended deworming interval for indoor cats.",
    "Can we get digital lab test results emailed directly?",
    "Inquiring about puppy starter vaccination package.",
    "Checking if ultrasound imaging is open on weekday afternoons.",
    "Requesting senior pet annual health screening details.",
    "Confirming doctor availability for next Tuesday morning.",
  ];

  const inqCount = await Inquiry.countDocuments();
  if (inqCount < 20 && profiles.length >= 20) {
    if (inqCount <= 2) await Inquiry.deleteMany({});
    const needed = 20 - (await Inquiry.countDocuments());
    const toInsert = [];
    for (let i = 20 - needed; i < 20; i++) {
      const p = profiles[i % profiles.length];
      toInsert.push({
        ownerid: String(p._id),
        o_name: p.pet_owner_name,
        p_number: p.phone_number,
        e_address: p.email_address,
        inquiry: inquiryMessages[i],
      });
    }
    if (toInsert.length) await Inquiry.insertMany(toInsert);
    console.log("Seeded 20 inquiries.");
  }

  // 6. Appointments (20 records)
  const reasons = ["General Checkup", "Vaccination", "Grooming", "Other"];
  const slots = ["8.00AM-8.30AM", "8.30AM-9.00AM", "9.30AM-10.00AM", "10.00AM-10.30AM"];

  const appCount = await Appointment.countDocuments();
  if (appCount < 20 && profiles.length >= 20) {
    if (appCount <= 2) await Appointment.deleteMany({});
    const needed = 20 - (await Appointment.countDocuments());
    const toInsert = [];
    for (let i = 20 - needed; i < 20; i++) {
      const p = profiles[i];
      const doc = doctorData[i % doctorData.length];
      const nicNum = String(199010000000 + i * 1234567).slice(0, 12);
      toInsert.push({
        name: p.pet_owner_name,
        nic: nicNum,
        email: p.email_address,
        contactNo: p.phone_number,
        petName: p.pet_name,
        petId: String(p._id),
        petType: p.pet_Type,
        date: daysOffset(i % 7),
        reasonFrVisit: reasons[i % reasons.length],
        availableAppointmentSlot: slots[i % slots.length],
        doctorId: String(doc.docID),
        doctorName: doc.docName,
      });
    }
    if (toInsert.length) await Appointment.insertMany(toInsert);
    console.log("Seeded 20 appointments.");
  }

  // 7. Checked-In Appointments (20 records)
  const checkedCount = await CheckedInAppointment.countDocuments();
  if (checkedCount < 20 && profiles.length >= 20) {
    if (checkedCount <= 2) await CheckedInAppointment.deleteMany({});
    const needed = 20 - (await CheckedInAppointment.countDocuments());
    const toInsert = [];
    for (let i = 20 - needed; i < 20; i++) {
      const p = profiles[(i + 5) % profiles.length];
      const doc = doctorData[(i + 3) % doctorData.length];
      const nicNum = String(198820000000 + i * 2345671).slice(0, 12);
      toInsert.push({
        name: p.pet_owner_name,
        nic: nicNum,
        email: p.email_address,
        contactNo: p.phone_number,
        petName: p.pet_name,
        petId: String(p._id),
        petType: p.pet_Type,
        date: daysOffset(-(i % 10)),
        reasonFrVisit: reasons[(i + 1) % reasons.length],
        availableAppointmentSlot: slots[(i + 2) % slots.length],
        doctorId: String(doc.docID),
        doctorName: doc.docName,
      });
    }
    if (toInsert.length) await CheckedInAppointment.insertMany(toInsert);
    console.log("Seeded 20 checked-in appointments.");
  }

  // 8. Laboratories (20 records)
  const labData = [
    { labType: "Blood Chemistry Lab", assignedLabAssistant: "Saman Kumara" },
    { labType: "Radiology & X-Ray Lab", assignedLabAssistant: "Nadeesha Perera" },
    { labType: "Hematology Lab", assignedLabAssistant: "Tharindu Silva" },
    { labType: "Ultrasound Imaging Unit", assignedLabAssistant: "Chathuri Fernando" },
    { labType: "Microbiology Lab", assignedLabAssistant: "Pradeep Jayasinghe" },
    { labType: "Urinalysis Lab", assignedLabAssistant: "Dilani Bandara" },
    { labType: "Parasitology Lab", assignedLabAssistant: "Nuwan Wijesekera" },
    { labType: "Histopathology Lab", assignedLabAssistant: "Ishani Senanayake" },
    { labType: "Virology Screening Lab", assignedLabAssistant: "Kasun Gunasekara" },
    { labType: "Endocrinology Lab", assignedLabAssistant: "Madhavi Herath" },
    { labType: "Cytology Lab", assignedLabAssistant: "Ruwan De Zoysa" },
    { labType: "Allergy & Immunology Lab", assignedLabAssistant: "Sachini Peiris" },
    { labType: "Cardiology ECG Unit", assignedLabAssistant: "Gayan Rathnayake" },
    { labType: "Toxicology Lab", assignedLabAssistant: "Anushka Mendis" },
    { labType: "Serology Testing Lab", assignedLabAssistant: "Chamara Gamage" },
    { labType: "Coagulation Lab", assignedLabAssistant: "Piumi Karunarathna" },
    { labType: "Dermatology Culture Lab", assignedLabAssistant: "Lahiru Dissanayake" },
    { labType: "Dental Radiography Unit", assignedLabAssistant: "Oshadi Wickrama" },
    { labType: "Avian Diagnostics Lab", assignedLabAssistant: "Isuru Jayawardena" },
    { labType: "Emergency Stat Lab", assignedLabAssistant: "Hashini Abeysekara" },
  ];

  const labCount = await Lab.countDocuments();
  if (labCount < 20) {
    if (labCount <= 2) await Lab.deleteMany({});
    const existingTypes = new Set((await Lab.find({}, "labType")).map((l) => l.labType));
    const toInsert = labData.filter((l) => !existingTypes.has(l.labType));
    if (toInsert.length) await Lab.insertMany(toInsert);
    console.log("Seeded 20 labs.");
  }

  // 9. Lab Reservations (20 records)
  const testTypes = [
    "Complete Blood Count",
    "Chest X-Ray",
    "Liver Function Panel",
    "Abdominal Ultrasound",
    "Skin Scraping Culture",
    "Urinalysis Panel",
    "Fecal Parasite Screen",
    "Biopsy Histopathology",
    "Parvovirus Rapid Test",
    "Thyroid Hormone T4",
    "Fine Needle Cytology",
    "Allergen IgE Panel",
    "Canine Echocardiogram",
    "Heavy Metal Screen",
    "Leptospirosis Serology",
    "PT/APTT Coagulation",
    "Fungal Wood Lamp Test",
    "Dental Root X-Ray",
    "Avian PCR Panel",
    "Electrolyte Stat Panel",
  ];

  const resvCount = await Reservation.countDocuments();
  if (resvCount < 20 && profiles.length >= 20) {
    if (resvCount <= 2) await Reservation.deleteMany({});
    const needed = 20 - (await Reservation.countDocuments());
    const times = ["08:30", "09:15", "10:00", "11:00", "13:30", "14:45", "16:00"];
    const toInsert = [];
    for (let i = 20 - needed; i < 20; i++) {
      const p = profiles[i];
      const doc = doctorData[i % doctorData.length];
      toInsert.push({
        petName: p.pet_name,
        petOwner: p.pet_owner_name,
        doctor: doc.docName,
        testType: testTypes[i],
        lab: labData[i].labType,
        time: times[i % times.length],
        date: isoDateOffset(i % 10),
        ownerContact: p.phone_number,
      });
    }
    if (toInsert.length) await Reservation.insertMany(toInsert);
    console.log("Seeded 20 lab reservations.");
  }

  // 10. Inventory Medicines (20 records) & 11. Pharmacy Medicines (20 records)
  const catalog = [
    { code: "MED-001", name: "Amoxicillin Vet 250mg", category: "Antibiotic", invQty: "180", phQty: 85, price: 450 },
    { code: "MED-002", name: "Rabies Vaccine Nobivac", category: "Vaccine", invQty: "140", phQty: 60, price: 1800 },
    { code: "MED-003", name: "DHPPiL 5-in-1 Vaccine", category: "Vaccine", invQty: "120", phQty: 55, price: 2400 },
    { code: "MED-004", name: "Meloxicam Oral 1.5mg/ml", category: "Anti-inflammatory", invQty: "95", phQty: 42, price: 950 },
    { code: "MED-005", name: "Ivermectin Chewable 68mcg", category: "Antiparasitic", invQty: "210", phQty: 90, price: 620 },
    { code: "MED-006", name: "Drontal Plus Dewormer", category: "Dewormer", invQty: "260", phQty: 110, price: 550 },
    { code: "MED-007", name: "Cephalexin Vet 500mg", category: "Antibiotic", invQty: "160", phQty: 74, price: 580 },
    { code: "MED-008", name: "Doxycycline Vet 100mg", category: "Antibiotic", invQty: "150", phQty: 65, price: 490 },
    { code: "MED-009", name: "Frontline Plus Spot-On", category: "Flea & Tick", invQty: "110", phQty: 48, price: 2150 },
    { code: "MED-010", name: "Bravecto Chew 10-20kg", category: "Flea & Tick", invQty: "80", phQty: 35, price: 4800 },
    { code: "MED-011", name: "Prednisolone Vet 5mg", category: "Steroid", invQty: "190", phQty: 88, price: 320 },
    { code: "MED-012", name: "Metronidazole Vet 250mg", category: "Antibiotic", invQty: "175", phQty: 72, price: 390 },
    { code: "MED-013", name: "Otomax Ear Drops 15ml", category: "Otology", invQty: "90", phQty: 40, price: 1350 },
    { code: "MED-014", name: "Tobramycin Ophthalmic Drops", category: "Ophthalmic", invQty: "85", phQty: 36, price: 890 },
    { code: "MED-015", name: "Apoquel 5.4mg Tablets", category: "Dermatology", invQty: "70", phQty: 30, price: 3200 },
    { code: "MED-016", name: "Ketoconazole Vet Shampoo", category: "Dermatology", invQty: "130", phQty: 54, price: 1450 },
    { code: "MED-017", name: "Cerenia Maropitant 24mg", category: "Antiemetic", invQty: "65", phQty: 28, price: 2650 },
    { code: "MED-018", name: "Omega-3 Pet Coat Syrup", category: "Supplement", invQty: "145", phQty: 62, price: 1650 },
    { code: "MED-019", name: "Glucosamine Joint Chews", category: "Supplement", invQty: "115", phQty: 50, price: 2200 },
    { code: "MED-020", name: "Ringer Lactate IV 500ml", category: "IV Fluids", invQty: "240", phQty: 100, price: 480 },
  ];

  const invCount = await MedicineIn.countDocuments();
  if (invCount < 20) {
    if (invCount <= 2) await MedicineIn.deleteMany({});
    const existingCodes = new Set((await MedicineIn.find({}, "item_no")).map((m) => m.item_no));
    const toInsert = catalog
      .filter((c) => !existingCodes.has(c.code))
      .map((c, idx) => ({
        product_name: c.name,
        item_no: c.code,
        category: c.category,
        quantity: c.invQty,
        Manufacture_date: daysOffset(-(120 + idx * 5)),
        expiry_date: daysOffset(400 + idx * 15),
      }));
    if (toInsert.length) await MedicineIn.insertMany(toInsert);
    console.log("Seeded 20 inventory medicines.");
  }

  const phCount = await Medicine.countDocuments();
  if (phCount < 20) {
    if (phCount <= 2) await Medicine.deleteMany({});
    const existingCodes = new Set((await Medicine.find({}, "medicineid")).map((m) => m.medicineid));
    const toInsert = catalog
      .filter((c) => !existingCodes.has(c.code))
      .map((c, idx) => ({
        medicineid: c.code,
        medicinename: c.name,
        category: c.category,
        quantity: c.phQty,
        price: c.price,
        manufacture: isoDateOffset(-(120 + idx * 5)),
        expire: isoDateOffset(400 + idx * 15),
      }));
    if (toInsert.length) await Medicine.insertMany(toInsert);
    console.log("Seeded 20 pharmacy medicines.");
  }
  const pharmacyMeds = await Medicine.find().limit(20);

  // 12. Buyer / Pharmacy Stock Requests (20 records)
  const reqCount = await Request.countDocuments();
  if (reqCount < 20 && pharmacyMeds.length >= 20) {
    if (reqCount <= 2) await Request.deleteMany({});
    const needed = 20 - (await Request.countDocuments());
    const toInsert = [];
    for (let i = 20 - needed; i < 20; i++) {
      const m = pharmacyMeds[i];
      toInsert.push({
        medicineid: String(m._id),
        medicinename: m.medicinename,
        quantity: 5 + (i % 6) * 5,
        status: "null",
      });
    }
    if (toInsert.length) await Request.insertMany(toInsert);
    console.log("Seeded 20 pharmacy requests.");
  }

  // 13. Prescriptions (20 records)
  const advices = [
    "Give with meals and ensure plenty of fresh drinking water.",
    "Monitor temperature daily and revisit in 7 days.",
    "Apply twice daily to affected area after gentle cleansing.",
    "Avoid vigorous exercise for 5 days; keep incision dry.",
    "Complete the full antibiotic course even if symptoms improve.",
    "Administer after evening meal; avoid dairy products.",
    "Keep indoors for 48 hours post-vaccination.",
    "Brush teeth gently with enzymatic pet toothpaste twice weekly.",
    "Use Elizabethan collar until skin irritation fully resolves.",
    "Feed bland boiled chicken and rice diet for 3 days.",
  ];

  const prescCount = await Prescription.countDocuments();
  if (prescCount < 20 && profiles.length >= 20) {
    if (prescCount <= 2) await Prescription.deleteMany({});
    const needed = 20 - (await Prescription.countDocuments());
    const toInsert = [];
    for (let i = 20 - needed; i < 20; i++) {
      const p = profiles[i];
      const med = catalog[i];
      const doc = doctorData[i % doctorData.length];
      toInsert.push({
        petid: String(p._id),
        medicine: `${med.name} — 1 dose twice daily for 5 days`,
        labreport: `${testTypes[i]} — Reviewed & Normal`,
        advicegiven: advices[i % advices.length],
        date: daysOffset(-(i % 14)),
        docid: String(doc.docID),
      });
    }
    if (toInsert.length) await Prescription.insertMany(toInsert);
    console.log("Seeded 20 prescriptions.");
  }

  // 14. Payments (20 records)
  const payCount = await PaymentModel.countDocuments();
  if (payCount < 20 && profiles.length >= 20) {
    if (payCount <= 2) await PaymentModel.deleteMany({});
    const needed = 20 - (await PaymentModel.countDocuments());
    const toInsert = [];
    for (let i = 20 - needed; i < 20; i++) {
      const p = profiles[i];
      toInsert.push({
        owner_name: p.pet_owner_name,
        email: p.email_address,
        contact_number: p.phone_number,
        pet_name: p.pet_name,
        appointment_number: String(101 + i),
        appointment_date: daysOffset(-(i % 10)),
      });
    }
    if (toInsert.length) await PaymentModel.insertMany(toInsert);
    console.log("Seeded 20 payments.");
  }
}

module.exports = seedDatabase;
