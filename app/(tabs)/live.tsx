import {
  Check,
  ChevronDown,
  ChevronLast,
  ChevronLeft,
  ChevronRight,
  Forward,
  Heart,
  MessageSquareMore,
  Music,
  Search,
  ShoppingBag,
  Tv,
  UserRound,
} from "lucide-react-native";
import React, { useState } from "react";
import {
  Image,
  ImageBackground,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function index() {
  const [count, setCount] = useState(0);
  const Tambah = () => {
    setCount(count + 1);
  };

  return (
    <ImageBackground
      source={require("../../assets/images/light.jpg")}
      resizeMode="cover"
      style={{ flex: 1 }}
    >
      <View
        style={{ flexDirection: "row", marginTop: 50, marginLeft: 16, gap: 10 }}
      >
        <UserRound color={"#ffffff"} size={20} />
        <Search color={"#ffffff"} size={20} />
        <View
          style={{
            flexDirection: "row",
            marginLeft: 40,
            gap: 10,
          }}
        >
          <Text style={{ color: "#ffffff90", fontWeight: "500", fontSize: 16 }}>
            Video
          </Text>
          <Text style={{ color: "#ffffff90", fontWeight: "500", fontSize: 16 }}>
            Live
          </Text>
          <Text style={{ color: "#ffffff", fontWeight: "500", fontSize: 16 }}>
            Untuk Anda
          </Text>
          <Tv color={"#ffffff"} style={{ marginLeft: 45 }} size={20} />
        </View>
      </View>

      <View
        style={{ left: 350, marginTop: 520, position: "absolute", gap: 10 }}
      >
        <Image
          source={require("../../assets/images/profile.jpg")}
          style={{
            width: 40,
            height: 40,
            borderRadius: 20,
            right: 4,
            borderWidth: 1,
            borderColor: "#ffffff",
            marginBottom: 10,
          }}
        />
        <TouchableOpacity onPress={Tambah}>
          <Heart color={"#ffffff"} size={30} />
        </TouchableOpacity>
        <Text style={{ left: 11, color: "#ffffff" }}>{count}</Text>
        <View style={{ paddingTop: 10 }}>
          <TouchableOpacity>
            <MessageSquareMore color={"#ffffff"} size={30} />
          </TouchableOpacity>
        </View>
        <View style={{ paddingTop: 15 }}>
          <TouchableOpacity>
            <Forward color={"#ffffff"} size={30} />
          </TouchableOpacity>
        </View>
        <View style={{ paddingTop: 15 }}>
          <TouchableOpacity>
            <View
              style={{
                width: 40,
                height: 40,
                backgroundColor: "#ffffff",
                borderRadius: 20,
                justifyContent: "center",
                alignItems: "center",
                borderWidth: 2,
                borderColor: "#f44915",
                right: 4,
              }}
            >
              <Text style={{ color: "#f44915", fontSize: 16 }}>S</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
      <View style={{ marginTop: 605 }}>
        <View
          style={{
            width: 180,
            height: 30,
            backgroundColor: "#00000056",
            left: 16,
            borderRadius: 5,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              top: 6,
            }}
          >
            <ShoppingBag size={15} color={"#ffffff"} />
            <Text style={{ color: "#ffffff" }}>|</Text>
            <Text style={{ color: "#f44915", fontWeight: "500", fontSize: 12 }}>
              Diskon $5
            </Text>
            <Text style={{ color: "#ffffff" }}>|</Text>
            <Text style={{ color: "#ffffff", fontWeight: "500", fontSize: 12 }}>
              Lihat Produk (2)
            </Text>
            <ChevronDown size={15} color="#ffffff" />
          </View>
        </View>
        <View style={{ flexDirection: "row", left: 16, top: 10, gap: 10, marginBottom:10 }}>
          <Text style={{ color: "#ffffff", fontWeight: "500", fontSize: 16 }}>
            @Feri Prasetyo
          </Text>
          <View
            style={{
              width: 20,
              height: 20,
              backgroundColor: "#ffe640",
              borderRadius: 10,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Check color="#ffffff" size={15} />
          </View>
        </View>
        <View>
          <Text
            style={{
              left: 16,
              color: "#ffffff",
              fontWeight: "400",
              fontSize: 13,
              top: 12,
              marginBottom:10
            }}
          >
            Lampu tidur waterproof
          </Text>
        </View>
        <View style={{ left: 16, top: 20, flexDirection: "row", gap: 10 }}>
          <Music size={17} color={"#ffffff"} />
          <Text style={{ color: "#ffffff80" }}>|</Text>
          <Text style={{ color: "#ffffff", fontWeight: "400", fontSize: 14 }}>
            Suara Asli - Feri Prasetyo
          </Text>
          <Text style={{ color: "#ffffff80" }}>|</Text>
          <ChevronRight size={17} color={"#ffffff"} />
        </View>
      </View>
    </ImageBackground>
  );
}
