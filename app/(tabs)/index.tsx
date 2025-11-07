import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React from 'react'
import { ImageBackground } from 'expo-image' // ใช้ตัวเดิม
import bgCafe from "@/assets/images/bg.jpg" // ใช้รูปเดิม

const index = () => {
  return (
    <View style={styles.container}>
      <ImageBackground 
        source={bgCafe} 
        style={styles.imgBackground} // <-- เปลี่ยนชื่อ style
        resizeMode="cover" // <-- ย้าย resizeMode มาเป็น prop และใช้ 'cover'
      >
        {/* เพิ่ม Overlay สีเข้มทับรูป */}
        <View style={styles.overlay} /> 

        {/* จัดกลุ่มข้อความและปุ่มให้อยู่ตรงกลาง */}
        <View style={styles.contentContainer}>
          <Text style={styles.title}>Peach bakery</Text>
          <Text style={styles.subtitle}>
            Find the best plants for your space and needs.
          </Text>

          {/* เพิ่มปุ่มกด */}
          <TouchableOpacity style={styles.button} activeOpacity={0.7}>
            <Text style={styles.buttonText}>Get Started</Text>
          </TouchableOpacity>
        </View>

      </ImageBackground>
    </View>
  )
}

export default index

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  imgBackground: {
    flex: 1, // ให้รูปเต็มจอ
    justifyContent: 'center', // จัดเนื้อหา (contentContainer) ให้อยู่กลางจอแนวตั้ง
    alignItems: 'center', // จัดเนื้อหา (contentContainer) ให้อยู่กลางจอแนวนอน
  },
  overlay: {
    // ...StyleSheet.absoluteFillObject ใช้เพื่อสร้าง View ให้ซ้อนทับเต็มพื้นที่
    ...StyleSheet.absoluteFillObject, 
    backgroundColor: 'rgba(0, 0, 0, 0.4)', // สีดำโปร่งแสง 40%
  },
  contentContainer: {
    // Container นี้จะลอยอยู่เหนือ overlay
    alignItems: 'center',
    paddingHorizontal: 20, // กันขอบซ้ายขวา
  },
  title: { // <-- เปลี่ยนชื่อจาก 'text'
    color: 'white',
    fontSize: 42,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10, // เพิ่มระยะห่างด้านล่าง
  },
  subtitle: {
    color: 'white',
    fontSize: 18,
    textAlign: 'center',
    opacity: 0.9, // ทำให้สีจางกว่า title เล็กน้อย
    marginBottom: 30, // เว้นที่ให้ปุ่ม
  },
  button: {
    backgroundColor: 'white', // ปุ่มสีขาว
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25, // ทำให้ปุ่มโค้งมน
    // สร้างเงาให้ปุ่ม (iOS)
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    // สร้างเงาให้ปุ่ม (Android)
    elevation: 5,
  },
  buttonText: {
    color: '#000', // ตัวอักษรสีดำ
    fontSize: 16,
    fontWeight: '600', // ตัวหนากว่าปกติเล็กน้อย
  }
})