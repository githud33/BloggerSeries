var myImage = document.getElementById('myImg-1'); // สมมติว่ามี ID ชื่อ 'myImg-1'
myImage.src = 'https://cdn.jsdelivr.net/gh/mey2015/image@main/uploads/รูปโลโก้แดง.png'; 
// myImage.style.display = 'none'; // เพิ่มบรรทัดนี้เพื่อปิดใช้งาน (ซ่อนรูปชั่วคราว)
//  พิมพ์ purge แทนตัว cdn เพื่อล้างแค้น https://purge.jsdelivr.net/
//  https://dl.dropboxusercontent.com/scl/fi/r9d79nujb8dz2nl9eyk4h/รูปโลโก้แดง.png?rlkey=2gyc9xmsl8djocievp5ckwphj
// เปลี่ยน URL รูปภาพ  https://dl.dropboxusercontent.com/scl/fi/r9d79nujb8dz2nl9eyk4h/รูปโลโก้แดง.png?rlkey=2gyc9xmsl8djocievp5ckwphj
// https://dl.dropboxusercontent.com/scl/fi/vbu9z9c0gv6cdrjdw4dcp/สัญลักษณ์ไว้อาลัย.png?rlkey=03y618x8sfrq3bzoh0yjwvmdo

// หากในหน้าเว็บมีแท็ก <img id="myImg-1"> ฝังอยู่แล้ว และต้องการใช้โค้ดชุดนี้สั่งซ่อนไม่ให้แสดงผลบนหน้าจอ ให้เปลี่ยนจากการใส่ src เป็นการตั้งค่า display = 'none' แทนครับ
var myImage = document.getElementById('myImg-1'); 
if (myImage) {
    myImage.style.display = 'none';
}

