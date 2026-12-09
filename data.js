// ฐานข้อมูลรวมทำเนียบรุ่น (ใช้ร่วมกันทั้งหน้าค้นหาและหน้าสมุด)
const allMembersData = [
    { group: "commander", groupName: "ผู้บังคับบัญชา", no: "01", name: "น.อ. เกรียงไกร รักนาวี", nickname: "ผู้การฯ", unit: "โรงเรียนพันจ่า กรมยุทธศึกษาทหารเรือ", quote1: "สร้างคน สร้างชาติ ด้วยวินัย", quote2: "เกียรติภูมิราชนาวี", photo: "https://flaticon.com" },
    { group: "admin", groupName: "นักเรียนปกครอง", no: "01", name: "ร.อ. องอาจ กล้าศึก", nickname: "ผู้กอง", unit: "กองนักเรียน โรงเรียนพันจ่า", quote1: "ระเบียบวินัย คือหัวใจของทหาร", quote2: "ก้าวไปด้วยกัน พันจ่า ๗๐", photo: "https://flaticon.com" },
    { group: "room1", groupName: "ROOM ๑", no: "01", name: "ร.อ. สมชาย ใจดี", nickname: "ชาย", unit: "กองเรือยุทธการ อ.สัตหีบ จ.ชลบุรี", quote1: "เกียรติศักดิ์ของข้า มอบไว้แก่กล้า", quote2: "เกียรติศักดิ์ห้าวหาญความลือแกล้วกล้า", photo: "https://flaticon.com" },
    { group: "room1", groupName: "ROOM ๑", no: "02", name: "ร.ท.หญิง ปวีณา สมบูรณ์", nickname: "ปอ", unit: "กรมอู่ทหารเรือ กรุงเทพมหานคร", quote1: "ปฏิบัติหน้าที่ด้วยความซื่อสัตย์สุจริต", quote2: "ราชนาวีไทย ก้าวไกลมั่นคง", photo: "https://flaticon.com" },
    { group: "room2", groupName: "ROOM ๒", no: "01", name: "พ.จ.อ. มานะ รักชาติ", nickname: "นะ", unit: "หน่วยบัญชาการนาวิกโยธิน อ.สัตหีบ จ.ชลบุรี", quote1: "ชาติ เกียรติ วินัย กล้าหาญ", quote2: "พร้อมรบทุกเมื่อ เพื่อแผ่นดินไทย", photo: "https://flaticon.com" },
    { group: "room3", groupName: "ROOM ๓", no: "01", name: "พ.จ.อ. วิชัย กล้าหาญ", nickname: "ชัย", unit: "ฐานทัพเรือสัตหีบ อ.สัตหีบ จ.ชลบุรี", quote1: "วินัยนำหน้า พัฒนาตน", quote2: "สามัคคีคือพลัง พันจ่านักเรียน ๗๐", photo: "https://flaticon.com" },
    { group: "room4", groupName: "ROOM ๔", no: "01", name: "พ.จ.อ. สมศักดิ์ มั่นคง", nickname: "ศักดิ์", unit: "ทัพเรือภาคที่ ๑ อ.สัตหีบ จ.ชลบุรี", quote1: "ทะเลคือบ้าน ทหารเรือคือชีวิต", quote2: "เกียรติยศแห่งราชนาวี", photo: "https://flaticon.com" }
];
