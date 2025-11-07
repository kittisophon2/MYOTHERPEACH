import React from 'react'
import { ScrollView, StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native' // <-- เพิ่ม Image
import gb from '@/assets/images/bg.jpg'
import { ImageBackground } from 'expo-image'
import logo from '@/assets/images/logo.avif'
const explore = () => {
  return (
    <ScrollView style={styles.container}>
       <ImageBackground source={gb} style={styles.header} resizeMode="cover">
        <Image 
          source={logo} 
          style={styles.logo} 
          resizeMode="contain"
        />
        <Text style={styles.title}>Bakery Shop</Text>
        <Text style={styles.subtitle}>สดใหม่ทุกวัน</Text>
      </ImageBackground>

      <View style={styles.menuContainer}>
  {/* Croissant */}
  <TouchableOpacity style={styles.menuCard}>
    <View style={styles.iconContainer}>
      <Text style={styles.icon}>🥐</Text>
    </View>
    <View style={styles.infoContainer}>
      <Text style={styles.itemName}>ครัวซองต์เนยสด</Text>
      <Text style={styles.itemDescription}>กรอบนอกนุ่มใน หอมเนยแท้จากฝรั่งเศส</Text>
      <Text style={styles.itemPrice}>฿55</Text>
    </View>
  </TouchableOpacity>

  {/* Donut */}
  <TouchableOpacity style={styles.menuCard}>
    <View style={styles.iconContainer}>
      <Text style={styles.icon}>🍩</Text>
    </View>
    <View style={styles.infoContainer}>
      <Text style={styles.itemName}>โดนัทช็อกโกแลต</Text>
      <Text style={styles.itemDescription}>เนื้อนุ่ม เคลือบช็อกโกแลตเข้มข้น</Text>
      <Text style={styles.itemPrice}>฿45</Text>
    </View>
  </TouchableOpacity>

  {/* Cupcake */}
  <TouchableOpacity style={styles.menuCard}>
    <View style={styles.iconContainer}>
      <Text style={styles.icon}>🧁</Text>
    </View>
    <View style={styles.infoContainer}>
      <Text style={styles.itemName}>คัพเค้กวนิลลา</Text>
      <Text style={styles.itemDescription}>เนื้อนุ่ม หอมหวาน ตกแต่งด้วยครีมสด</Text>
      <Text style={styles.itemPrice}>฿40</Text>
    </View>
  </TouchableOpacity>

  {/* Bread */}
  <TouchableOpacity style={styles.menuCard}>
    <View style={styles.iconContainer}>
      <Text style={styles.icon}>🍞</Text>
    </View>
    <View style={styles.infoContainer}>
      <Text style={styles.itemName}>ขนมปังโฮลวีต</Text>
      <Text style={styles.itemDescription}>เพื่อสุขภาพ ทำจากข้าวสาลีแท้ 100%</Text>
      <Text style={styles.itemPrice}>฿35</Text>
    </View>
  </TouchableOpacity>

  {/* Pie */}
  <TouchableOpacity style={styles.menuCard}>
    <View style={styles.iconContainer}>
      <Text style={styles.icon}>🥧</Text>
    </View>
    <View style={styles.infoContainer}>
      <Text style={styles.itemName}>พายแอปเปิ้ล</Text>
      <Text style={styles.itemDescription}>แป้งกรอบ ไส้แอปเปิ้ลหอมอบอุ่น</Text>
      <Text style={styles.itemPrice}>฿65</Text>
    </View>
  </TouchableOpacity>

  {/* Cake */}
  <TouchableOpacity style={styles.menuCard}>
    <View style={styles.iconContainer}>
      <Text style={styles.icon}>🍰</Text>
    </View>
    <View style={styles.infoContainer}>
      <Text style={styles.itemName}>เค้กสตรอว์เบอร์รี</Text>
      <Text style={styles.itemDescription}>เนื้อเค้กนุ่ม ครีมสดกับสตรอว์เบอร์รีสด</Text>
      <Text style={styles.itemPrice}>฿85</Text>
    </View>
  </TouchableOpacity>
</View>
    </ScrollView>
  )
}

export default explore

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#4CAF50', // สีเขียวสดใส
    padding: 20, // ลด padding ลงเล็กน้อย
    paddingTop: 50, // ปรับให้โลโก้ไม่ชิดขอบจอด้านบนเกินไป
    alignItems: 'center', // จัดองค์ประกอบทั้งหมดใน Header ให้อยู่ตรงกลางแนวนอน
  },
  logo: {
    width: 80, // กำหนดความกว้างของโลโก้
    height: 90, // กำหนดความสูงของโลโก้ (ปรับให้เข้ากับสัดส่วนโลโก้ของคุณ)
    marginBottom: 20, // เว้นระยะห่างด้านล่างโลโก้
    borderRadius: 60, // ทำให้โลโก้เป็นวงกลม (ถ้าโลโก้ของคุณเป็นสี่เหลี่ยมจัตุรัส)
    // เพิ่มเงาให้โลโก้ดูมีมิติมากขึ้น
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  title: {
    fontSize: 28, // ลดขนาด title ลงเล็กน้อยให้เข้ากับโลโก้
    fontWeight: 'bold',
    color: '#000000ff',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#000000ff',
  },
  menuContainer: {
    padding: 15,
  },
  menuCard: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  iconContainer: {
    width: 80,
    height: 80,
    backgroundColor: '#e8f5e9',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  icon: {
    fontSize: 40,
  },
  infoContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  itemName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  itemDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  itemPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#388E3C',
  },
})