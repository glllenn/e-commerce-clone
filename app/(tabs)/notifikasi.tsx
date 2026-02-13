import {
  BookHeart,
  ChevronDown,
  ChevronRight,
  Handbag,
  MessageCircleMore,
  Receipt,
  ShoppingCart,
  Wallet,
} from "lucide-react-native";
import React from "react";
import { Image, ScrollView, Text, View } from "react-native";

export default function notifikasi() {
  return (
    <ScrollView>
      <View style={{ width: "100%", height: 150, backgroundColor: "#ffffff" }}>
        <View
          style={{
            position: "absolute",   
            left: 16,
            top: 55,
            flexDirection: "row",
            gap: 20,
          }}
        >
          <Text style={{ fontSize: 18, fontWeight: "400", color: "#000000" }}>
            Notifikasi
          </Text>
        </View>
        <View
          style={{
            position: "absolute",
            right: 16,
            top: 55,
            flexDirection: "row",
            gap: 20,
          }}
        >
          <ShoppingCart size={"20"} color={"#f44915"} />
          <MessageCircleMore size={"20"} color={"#f44915"} />
        </View>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginTop: 115,
          }}
        >
          <View>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 5,
                justifyContent: "center",
              }}
            >
              <Text
                style={{ textAlign: "center", color: "#f44915", fontSize: 14 }}
              >
                Notifikasi Saya
              </Text>
              <View
                style={{
                  width: 15,
                  height: 15,
                  backgroundColor: "#f44915",
                  borderRadius: 10,
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Text style={{ color: "#ffffff", fontSize: 10 }}>41</Text>
              </View>
            </View>
            <Text style={{ fontWeight: "900", color: "#f44915" }}>
              ________________________________
            </Text>
          </View>
          <View>
            <Text
              style={{ textAlign: "center", color: "#000000", fontSize: 14 }}
            >
              Notifikasi Toko
            </Text>
            <Text style={{ fontWeight: "900", color: "#ffffff" }}>
              ________________________________
            </Text>
          </View>
        </View>
      </View>
      <View
        style={{
          width: "100%",
          height: 295,
          backgroundColor: "#ffffff",
          marginTop: 20,
        }}
      >
        <View style={{ flexDirection: "row", gap: 10, left: 16, top: 16 }}>
          <View
            style={{
              width: 35,
              height: 35,
              backgroundColor: "#ffffff",
              borderRadius: 20,
              justifyContent: "center",
              alignItems: "center",
              borderWidth: 1,
              borderColor: "#d1d1d1",
            }}
          >
            <Receipt size={20} color={"#ffe100"} />
          </View>
          <View>
            <Text style={{ color: "#000000", fontWeight: 400, fontSize: 14 }}>
              Promo Shopee
            </Text>
            <Text style={{ color: "#b2b2b2", fontWeight: 400, fontSize: 14 }}>
              Klik duluan buat lihat juga Gebyar Ramad...
            </Text>
            <View></View>
          </View>
          <View
            style={{
              width: 15,
              height: 15,
              backgroundColor: "#f44915",
              borderRadius: 10,
              justifyContent: "center",
              alignItems: "center",
              marginTop: 10,
            }}
          >
            <Text style={{ color: "#ffffff", fontSize: 10 }}>41</Text>
          </View>
          <ChevronRight size={20} color={"#d1d1d1"} style={{ marginTop: 15 }} />
        </View>
        <View style={{ marginTop: 16, marginBottom: 16 }}>
          <Text style={{ color: "#d1d1d15c" }}>
            ____________________________________________________________
          </Text>
        </View>
        <View style={{ flexDirection: "row", gap: 10, left: 16 }}>
          <View
            style={{
              width: 35,
              height: 35,
              backgroundColor: "#ffffff",
              borderRadius: 20,
              justifyContent: "center",
              alignItems: "center",
              borderWidth: 1,
              borderColor: "#d1d1d1",
            }}
          >
            <BookHeart size={20} color={"#84c9b3"} />
          </View>
          <View>
            <Text style={{ color: "#000000", fontWeight: 400, fontSize: 14 }}>
              Live, Video, dan Hadiah
            </Text>
            <Text style={{ color: "#b2b2b2", fontWeight: 400, fontSize: 14 }}>
              DISKON STATIONARY CUMA DI LIVE, NA...
            </Text>
            <View></View>
          </View>
          <View
            style={{
              width: 15,
              height: 15,
              backgroundColor: "#f44915",
              borderRadius: 10,
              justifyContent: "center",
              alignItems: "center",
              marginTop: 10,
            }}
          >
            <Text style={{ color: "#ffffff", fontSize: 10 }}>41</Text>
          </View>
          <ChevronRight size={20} color={"#d1d1d1"} style={{ marginTop: 15 }} />
        </View>
        <View style={{ marginTop: 2, marginBottom: 16 }}>
          <Text style={{ color: "#d1d1d15c" }}>
            ____________________________________________________________
          </Text>
        </View>
        <View style={{ flexDirection: "row", gap: 10, left: 16 }}>
          <View
            style={{
              width: 35,
              height: 35,
              backgroundColor: "#ffffff",
              borderRadius: 20,
              justifyContent: "center",
              alignItems: "center",
              borderWidth: 1,
              borderColor: "#d1d1d1",
            }}
          >
            <Wallet size={20} color={"#f44915"} />
          </View>
          <View>
            <Text style={{ color: "#000000", fontWeight: 400, fontSize: 14 }}>
              Keuangan
            </Text>
            <Text style={{ color: "#b2b2b2", fontWeight: 400, fontSize: 14 }}>
              Pembayaran sebesar $17.99 gagal karen...
            </Text>
            <View></View>
          </View>
          <View
            style={{
              width: 15,
              height: 15,
              backgroundColor: "#f44915",
              borderRadius: 10,
              justifyContent: "center",
              alignItems: "center",
              marginTop: 10,
            }}
          >
            <Text style={{ color: "#ffffff", fontSize: 10 }}>41</Text>
          </View>
          <ChevronRight size={20} color={"#d1d1d1"} style={{ marginTop: 15 }} />
        </View>
        <View style={{ marginTop: 2, marginBottom: 16 }}>
          <Text style={{ color: "#d1d1d15c" }}>
            ____________________________________________________________
          </Text>
        </View>
        <View style={{ flexDirection: "row", gap: 10, left: 16 }}>
          <View
            style={{
              width: 35,
              height: 35,
              backgroundColor: "#ffffff",
              borderRadius: 20,
              justifyContent: "center",
              alignItems: "center",
              borderWidth: 1,
              borderColor: "#d1d1d1",
            }}
          >
            <Handbag size={20} color={"#f44915"} />
          </View>
          <View>
            <Text style={{ color: "#000000", fontWeight: 400, fontSize: 14 }}>
              Info Shopee
            </Text>
            <Text style={{ color: "#b2b2b2", fontWeight: 400, fontSize: 14 }}>
              Selalu monitor dan pastikan lagi nomor V...
            </Text>
            <View></View>
          </View>
          <View
            style={{
              width: 15,
              height: 15,
              backgroundColor: "#f44915",
              borderRadius: 10,
              justifyContent: "center",
              alignItems: "center",
              marginTop: 10,
            }}
          >
            <Text style={{ color: "#ffffff", fontSize: 10 }}>41</Text>
          </View>
          <ChevronRight size={20} color={"#d1d1d1"} style={{ marginTop: 15 }} />
        </View>
      </View>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          padding: 16,
        }}
      >
        <Text style={{ fontWeight: 400, color: "#6f6f6f" }}>
          Status Pesanan
        </Text>
        <Text style={{ fontWeight: 400, color: "#d1d1d1" }}>
          Tandai Sudah Dibaca
        </Text>
      </View>
      <View style={{ width: "100%", height: 535, backgroundColor: "#ffffff" }}>
        <View style={{ flexDirection: "row", left: 16, gap: 10, top: 16 }}>
          <Image
            source={require("../../assets/images/chair.jpg")}
            style={{ width: 50, height: 50 }}
          />
          <View>
            <Text style={{ color: "#000000", fontSize: 14 }}>
              Pesanan Diserahkan ke Jasa Kirim
            </Text>
            <Text style={{ color: "#b2b2b2", fontSize: 14, top: 2 }}>
              Cek rincian dan lacak pesanan{"\n"}260210BJAR2X09 di sini.
            </Text>
            <Text style={{ color: "#b2b2b2", fontSize: 12, top: 6 }}>
              11:55
            </Text>
          </View>
          <ChevronDown
            size={20}
            color={"#d1d1d1"}
            style={{ marginTop: 15, marginLeft: 50 }}
          />
        </View>
        <View style={{ marginTop: 16, marginBottom: 16 }}>
          <Text style={{ color: "#d1d1d15c" }}>
            ____________________________________________________________
          </Text>
        </View>
        <View style={{ flexDirection: "row", left: 16, gap: 10 }}>
          <Image
            source={require("../../assets/images/clock.jpg")}
            style={{ width: 50, height: 50 }}
          />
          <View>
            <Text style={{ color: "#000000", fontSize: 14 }}>
              Pesanan Diserahkan ke Jasa Kirim
            </Text>
            <Text style={{ color: "#b2b2b2", fontSize: 14, top: 2 }}>
              Cek rincian dan lacak pesanan{"\n"}260210BJAR2X09 di sini.
            </Text>
            <Text style={{ color: "#b2b2b2", fontSize: 12, top: 6 }}>
              19:50
            </Text>
          </View>
          <ChevronDown
            size={20}
            color={"#d1d1d1"}
            style={{ marginTop: 15, marginLeft: 50 }}
          />
        </View>
        <View style={{ marginTop: 2, marginBottom: 16 }}>
          <Text style={{ color: "#d1d1d15c" }}>
            ____________________________________________________________
          </Text>
        </View>
        <View style={{ flexDirection: "row", left: 16, gap: 10 }}>
          <Image
            source={require("../../assets/images/calendar.jpg")}
            style={{ width: 50, height: 50 }}
          />
          <View>
            <Text style={{ color: "#000000", fontSize: 14 }}>
              Pesanan Diserahkan ke Jasa Kirim
            </Text>
            <Text style={{ color: "#b2b2b2", fontSize: 14, top: 2 }}>
              Cek rincian dan lacak pesanan{"\n"}260210BJAR2X09 di sini.
            </Text>
            <Text style={{ color: "#b2b2b2", fontSize: 12, top: 6 }}>
              19:50
            </Text>
          </View>
          <ChevronDown
            size={20}
            color={"#d1d1d1"}
            style={{ marginTop: 15, marginLeft: 50 }}
          />
        </View>
        <View style={{ marginTop: 2, marginBottom: 16 }}>
          <Text style={{ color: "#d1d1d15c" }}>
            ____________________________________________________________
          </Text>
        </View>
        <View style={{ flexDirection: "row", left: 16, gap: 10 }}>
          <Image
            source={require("../../assets/images/bookshelve.jpg")}
            style={{ width: 50, height: 50 }}
          />
          <View>
            <Text style={{ color: "#000000", fontSize: 14 }}>
              Pesanan Diserahkan ke Jasa Kirim
            </Text>
            <Text style={{ color: "#b2b2b2", fontSize: 14, top: 2 }}>
              Cek rincian dan lacak pesanan{"\n"}260210BJAR2X09 di sini.
            </Text>
            <Text style={{ color: "#b2b2b2", fontSize: 12, top: 6 }}>
              19:50
            </Text>
          </View>
          <ChevronDown
            size={20}
            color={"#d1d1d1"}
            style={{ marginTop: 15, marginLeft: 50 }}
          />
        </View>
        <View style={{ marginTop: 2, marginBottom: 16 }}>
          <Text style={{ color: "#d1d1d15c" }}>
            ____________________________________________________________
          </Text>
        </View>
        <View style={{ flexDirection: "row", left: 16, gap: 10 }}>
          <Image
            source={require("../../assets/images/cup.jpg")}
            style={{ width: 50, height: 50 }}
          />
          <View>
            <Text style={{ color: "#000000", fontSize: 14 }}>
              Pesanan Diserahkan ke Jasa Kirim
            </Text>
            <Text style={{ color: "#b2b2b2", fontSize: 14, top: 2 }}>
              Cek rincian dan lacak pesanan{"\n"}260210BJAR2X09 di sini.
            </Text>
            <Text style={{ color: "#b2b2b2", fontSize: 12, top: 6 }}>
              19:50
            </Text>
          </View>
          <ChevronDown
            size={20}
            color={"#d1d1d1"}
            style={{ marginTop: 15, marginLeft: 50 }}
          />
        </View>
      </View>
    </ScrollView>
  );
}
