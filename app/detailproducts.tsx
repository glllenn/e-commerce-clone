import { useLocalSearchParams } from "expo-router";
import {
  ArrowLeft,
  ChevronRight,
  Dot,
  EllipsisVertical,
  Forward,
  Heart,
  MessageCircleMore,
  ShieldCheck,
  ShoppingCart,
  Trophy,
  Van,
  Wallet,
} from "lucide-react-native";
import React from "react";
import {
  Dimensions,
  Image,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";

type productsType = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
};

const { width } = Dimensions.get("window");

export default function detailproducts() {
  const parameter = useLocalSearchParams();
  const product: productsType = JSON.parse(parameter.product as string);

  return (
    <View style={{ flex: 1, backgroundColor: "#ffffff" }}>
      <ScrollView>
        <View
          style={{
            width: "100%",
            height: 320,
            backgroundColor: "#ffffff",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <View
            style={{
              flexDirection: "row",
              width: "90%",
              position: "absolute",
              top: 40,
              gap: 5,
            }}
          >
            <View
              style={{
                width: 33,
                height: 33,
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "#1111114b",
                borderRadius: 20,
              }}
            >
              <ArrowLeft size={20} color="#ffffff" />
            </View>
            <View
              style={{
                width: 33,
                height: 33,
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "#1111114b",
                borderRadius: 20,
                marginLeft: 210,
              }}
            >
              <Forward size={20} color="#ffffff" />
            </View>
            <View
              style={{
                width: 33,
                height: 33,
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "#1111114b",
                borderRadius: 20,
              }}
            >
              <ShoppingCart size={20} color="#ffffff" />
            </View>
            <View
              style={{
                width: 33,
                height: 33,
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "#1111114b",
                borderRadius: 20,
              }}
            >
              <EllipsisVertical size={20} color="#ffffff" />
            </View>
          </View>
          <Image
            source={{ uri: product.image }}
            style={{
              width: width * 0.8,
              height: 260,
              resizeMode: "contain",
              marginTop: 20,
            }}
          />
        </View>

        <View
          style={{
            backgroundColor: "#ffffff",
            paddingLeft: 16,
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
            <Text
              style={{
                marginTop: 35,
                fontSize: 20,
                fontWeight: "800",
                color: "#f44915",
                marginBottom: 6,
              }}
            >
              ${product.price}
            </Text>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 6,
                left: 188,
              }}
            >
              <Text
                style={{
                  marginTop: 35,
                  marginBottom: 6,
                  fontSize: 12,
                  color: "#64748b",
                  fontWeight: "400",
                }}
              >
                10RB+ Terjual
              </Text>
              <Heart
                size={15}
                color={"#e5e5e5"}
                style={{ marginTop: 35, marginBottom: 6 }}
              />
            </View>
          </View>

          <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
            <View
              style={{
                marginBottom: 10,
                marginTop: 6,
                width: 70,
                height: 20,
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "#ffedd500",
                borderRadius: 4,
                borderWidth: 1,
                borderColor: "#f4491544",
              }}
            >
              <Text
                style={{ fontSize: 8, color: "#f44915", fontWeight: "300" }}
              >
                Hadiah Gratis
              </Text>
            </View>
            <ChevronRight color={"#e5e5e5"} size={17} style={{ left: 275 }} />
          </View>

          <Text
            style={{
              fontSize: 16,
              fontWeight: "400",
              color: "#0f172a",
              lineHeight: 22,
            }}
          >
            {product.title}
          </Text>
        </View>
        <Text style={{ color: "#e5e5e5" }}>
          ____________________________________________________________
        </Text>

        <View
          style={{
            left: 16,
            flexDirection: "row",
            alignItems: "center",
            marginTop: 10,
          }}
        >
          <Van size={20} color={"#84c9b3"} />
          <View style={{ marginLeft: 10 }}>
            <Text style={{ fontSize: 14, fontWeight: "400" }}>
              Garansi tiba 2 jam, jika pesan sebelum 15:00
            </Text>
            <Text style={{ fontSize: 12, color: "#64748b", fontWeight: "400" }}>
              Dapatkan Voucher s/d $20 jika pesanan terlambat.
            </Text>
          </View>
          <ChevronRight color={"#e5e5e5"} size={17} style={{ left: 42 }} />
        </View>
        <Text style={{ color: "#e5e5e5" }}>
          ____________________________________________________________
        </Text>
        <View
          style={{
            left: 16,
            flexDirection: "row",
            alignItems: "center",
            marginTop: 10,
          }}
        >
          <ShieldCheck size={20} color={"#ff9778"} />
          <Text style={{ marginLeft: 10, fontSize: 14, fontWeight: "400" }}>
            Bebas Pengembalian
          </Text>
          <Dot size={15} style={{ marginLeft: 10 }} />
          <Text style={{ marginLeft: 10, fontSize: 14, fontWeight: "400" }}>
            COD-Cek Dulu
          </Text>
          <ChevronRight color={"#e5e5e5"} size={17} style={{ left: 66 }} />
        </View>
        <Text style={{ color: "#e5e5e5" }}>
          ____________________________________________________________
        </Text>
        <View
          style={{
            left: 16,
            flexDirection: "row",
            alignItems: "center",
            marginTop: 10,
          }}
        >
          <Wallet size={20} color={"#ff9778"} />
          <Text style={{ marginLeft: 10, fontSize: 14, fontWeight: "400" }}>
            SPayLater: Cicila pasti 0%= Diskon $5
          </Text>
          <ChevronRight color={"#e5e5e5"} size={17} style={{ left: 88 }} />
        </View>
        <Text style={{ color: "#e5e5e5" }}>
          ____________________________________________________________
        </Text>
        <View style={{ backgroundColor: "#ff987859", height: 38 }}>
          <View
            style={{
              left: 16,
              flexDirection: "row",
              alignItems: "center",
              marginTop: 10,
            }}
          >
            <Trophy size={20} color={"#f17664"} />
            <Text
              style={{
                marginLeft: 10,
                fontSize: 14,
                fontWeight: "400",
                color: "#f17664",
              }}
            >
              No. 2 terlaris di Shopee
            </Text>
            <ChevronRight color={"#f17664"} size={17} style={{ left: 177 }} />
          </View>
        </View>

        {/* INFO */}
        <View
          style={{
            backgroundColor: "#ffffff",
            padding: 16,
            marginTop: 10,
          }}
        >
          <Text style={{ fontSize: 14, fontWeight: "700", marginBottom: 8 }}>
            Deskripsi Produk
          </Text>

          <Text
            style={{
              fontSize: 13,
              color: "#475569",
              lineHeight: 20,
            }}
          >
            {product.description}
          </Text>

          <View style={{ marginTop: 12 }}>
            <Text style={{ fontSize: 12, color: "#64748b" }}>
              Kategori : {product.category}
            </Text>
            <Text style={{ fontSize: 12, color: "#64748b", marginTop: 4 }}>
              Pengiriman cepat • COD tersedia • Gratis pengembalian
            </Text>
          </View>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      <View
        style={{
          position: "absolute",
          bottom: 0,
          width: "100%",
          height: 60,
          backgroundColor: "#84c9b3",
          flexDirection: "row",
          borderTopWidth: 1,
          borderColor: "#84c9b3",
        }}
      >
        <Pressable
          style={{
            width: "25%",
            justifyContent: "center",
            alignItems: "center",
            // borderRightWidth: 1,
            // borderColor: "#000000",
          }}
        >
          <MessageCircleMore size={22} color={"#ffffff"} />
        </Pressable>
        <Text style={{ color: "#7ca598", fontSize: 20, top: 15 }}>|</Text>
        <Pressable
          style={{
            width: "25%",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <ShoppingCart size={22} color={"#ffffff"} />
        </Pressable>
        <Pressable
          style={{
            width: "50%",
            backgroundColor: "#f44915",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text
            style={{
              color: "#ffffff",
              fontSize: 16,
              fontWeight: "400",
            }}
          >
            Beli Sekarang
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
