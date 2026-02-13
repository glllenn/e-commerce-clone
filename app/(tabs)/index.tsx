import { router } from "expo-router";
import {
  Camera,
  ChevronRight,
  Coins,
  Crown,
  Ellipsis,
  Gamepad2,
  HeartPlus,
  MapPin,
  MessageCircleMore,
  ScanLine,
  Search,
  ShoppingCart,
  Star,
  Utensils,
  Van,
  Vibrate,
  Wallet,
} from "lucide-react-native";
import React, { useEffect, useState } from "react";
import { Image, Pressable, ScrollView, Text, View } from "react-native";

type productsType = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
};

export default function Index() {
  const [data, setData] = useState<productsType[]>([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => response.json())
      .then((result) => {
        setData(result);
      });
  }, []);

  return (
    <ScrollView>
      <View style={{ width: "100%", height: 100, backgroundColor: "#f44915" }}>
        <View
          style={{
            width: 280,
            height: 40,
            borderRadius: 10,
            backgroundColor: "#ffffff",
            top: 45,
            justifyContent: "center",
            alignItems: "center",
            left: 16,
          }}
        >
          <View style={{ flexDirection: "row", gap: 20 }}>
            <Search size={20} color={"#f44915"} />
            <Text style={{ fontSize: 14, color: "#f44915", fontWeight: 500 }}>
              Coles Sunsecreen 1 Liter
            </Text>
            <Camera size={20} color={"#bebebe"} />
          </View>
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
          <ShoppingCart size={"20"} color={"#ffffff"} />
          <MessageCircleMore size={"20"} color={"#ffffff"} />
        </View>
      </View>
      <View
        style={{
          width: 360,
          height: 60,
          backgroundColor: "#ffffff",
          margin: 16,
          borderRadius: 10,
          left: 0,
        }}
      >
        <View style={{ flexDirection: "row", gap: 10, top: 15, left: 16 }}>
          <ScanLine size={20} color={"#f44915"} style={{ top: 7 }} />
          <View style={{ left: 10 }}>
            <View style={{ flexDirection: "row", gap: 5 }}>
              <Image
                source={require("../../assets/images/spaylog.jpg")}
                style={{ width: 15, height: 15 }}
              />
              <Text style={{ fontSize: 14, fontWeight: 500, color: "#000000" }}>
                Rp1.974
              </Text>
            </View>
            <Text style={{ fontSize: 12, fontWeight: 600, color: "#f44915" }}>
              Cashback Saldo
            </Text>
          </View>
          <View style={{ left: 20 }}>
            <View style={{ flexDirection: "row", gap: 5 }}>
              <Coins size={15} color={"#ffea00"} />
              <Text style={{ fontSize: 14, fontWeight: 500, color: "#000000" }}>
                Cek-in!
              </Text>
            </View>
            <Text style={{ fontSize: 12, fontWeight: 300, color: "#0000008f" }}>
              Klaim 25RB!
            </Text>
          </View>
          <View style={{ left: 32 }}>
            <View style={{ flexDirection: "row", gap: 5 }}>
              <Wallet size={15} color={"#ff7878"} />
              <Text style={{ fontSize: 14, fontWeight: 500, color: "#000000" }}>
                SPay Later
              </Text>
            </View>
            <Text style={{ fontSize: 12, fontWeight: 300, color: "#0000008f" }}>
              Diskon 50RB!
            </Text>
          </View>
        </View>
      </View>

      <View
        style={{
          width: 360,
          height: 90,
          backgroundColor: "#ffffff",
          borderRadius: 10,
          left: 16,
          top: 0,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            top: 15,
            justifyContent: "space-between",
            gap: 10,
            paddingHorizontal: 16,
          }}
        >
          <View>
            <View
              style={{
                width: 40,
                height: 40,
                justifyContent: "center",
                alignItems: "center",
                borderRadius: 10,
                backgroundColor: "#ffffff",
                borderWidth: 1,
                borderColor: "#efefef",
                left: 10,
              }}
            >
              <Vibrate size={25} color={"#70a886"} />
            </View>
            <Text
              style={{
                fontSize: 10,
                fontWeight: 400,
                color: "#000000",
                top: 3,
                textAlign: "center",
              }}
            >
              Pulsa,{"\n"}Tagihan, dan ...
            </Text>
          </View>
          <View>
            <View
              style={{
                width: 40,
                height: 40,
                justifyContent: "center",
                alignItems: "center",
                borderRadius: 10,
                backgroundColor: "#ffffff",
                borderWidth: 1,
                borderColor: "#efefef",
                left: 5,
              }}
            >
              <Utensils size={20} color={"#f44915"} />
            </View>
            <Text
              style={{
                fontSize: 10,
                fontWeight: 400,
                color: "#000000",
                top: 3,
                textAlign: "center",
              }}
            >
              ShopeeFood
            </Text>
          </View>
          <View>
            <View
              style={{
                width: 40,
                height: 40,
                justifyContent: "center",
                alignItems: "center",
                borderRadius: 10,
                backgroundColor: "#ffffff",
                borderWidth: 1,
                borderColor: "#efefef",
              }}
            >
              <Crown size={20} color={"#f44915"} />
            </View>
            <Text
              style={{
                fontSize: 10,
                fontWeight: 400,
                color: "#000000",
                top: 3,
                textAlign: "center",
              }}
            >
              ShopeeVIP
            </Text>
          </View>
          <View>
            <View
              style={{
                width: 40,
                height: 40,
                justifyContent: "center",
                alignItems: "center",
                borderRadius: 10,
                backgroundColor: "#ffffff",
                borderWidth: 1,
                borderColor: "#efefef",
              }}
            >
              <Gamepad2 size={20} color={"#157df4"} />
            </View>
            <Text
              style={{
                fontSize: 10,
                fontWeight: 400,
                color: "#000000",
                top: 3,
                textAlign: "center",
              }}
            >
              Shopee{"\n"}Games
            </Text>
          </View>
          <View>
            <View
              style={{
                width: 40,
                height: 40,
                justifyContent: "center",
                alignItems: "center",
                borderRadius: 10,
                backgroundColor: "#ffffff",
                borderWidth: 1,
                borderColor: "#efefef",
                left: 7,
              }}
            >
              <HeartPlus size={20} color={"#ff0000"} />
            </View>
            <Text
              style={{
                fontSize: 10,
                fontWeight: 400,
                color: "#000000",
                top: 3,
                textAlign: "center",
              }}
            >
              Shopee Pilih{"\n"}Lokal
            </Text>
          </View>
        </View>
      </View>
      <View
        style={{
          marginTop: 17,
          left: 16,
          flexDirection: "row",
          justifyContent: "space-between",
          width: 360,
        }}
      >
        <View
          style={{
            width: 175,
            height: 170,
            backgroundColor: "#ffffff",
            borderRadius: 10,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              padding: 10,
            }}
          >
            <Text style={{ fontSize: 14, fontWeight: 500, color: "#f44915" }}>
              Shopee Live
            </Text>
            <ChevronRight
              size={15}
              color={"#aeaeae"}
              style={{ top: 3, left: 3 }}
            />
          </View>
          <View
            style={{ flexDirection: "row", justifyContent: "space-around" }}
          >
            <Image
              source={require("../../assets/images/headphonenew.png")}
              style={{ width: 80, height: 120, borderRadius: 10 }}
            />
            <Image
              source={require("../../assets/images/shampooneww.png")}
              style={{ width: 80, height: 120, borderRadius: 10 }}
            />
          </View>
        </View>
        <View
          style={{
            width: 175,
            height: 170,
            backgroundColor: "#ffffff",
            borderRadius: 10,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              padding: 10,
            }}
          >
            <Text style={{ fontSize: 14, fontWeight: 500, color: "#f44915" }}>
              Shopee Video
            </Text>
            <ChevronRight
              size={15}
              color={"#aeaeae"}
              style={{ top: 3, left: 3 }}
            />
          </View>
          <View
            style={{ flexDirection: "row", justifyContent: "space-around" }}
          >
            <Image
              source={require("../../assets/images/lampnew.png")}
              style={{ width: 80, height: 120, borderRadius: 10 }}
            />
            <Image
              source={require("../../assets/images/toothbrushnew.png")}
              style={{ width: 80, height: 120, borderRadius: 10 }}
            />
          </View>
        </View>
      </View>
      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
          justifyContent: "space-between",
          paddingHorizontal: 16,
          marginTop: 10,
        }}
      >
        {data.map((item) => (
          <Pressable
            key={item.id}
            onPress={() =>
              router.push({
                pathname: "/detailproducts",
                params: { product: JSON.stringify(item) },
              })
            }
          >
            <View
              key={item.id}
              style={{
                width: 175,
                backgroundColor: "#ffffff",
                borderRadius: 10,
                padding: 10,
                marginBottom: 14,
              }}
            >
              <Image
                source={{ uri: item.image }}
                style={{
                  width: "100%",
                  height: 120,
                  borderRadius: 10,
                  marginBottom: 6,
                  resizeMode: "contain",
                }}
              />

              <Text
                style={{
                  fontSize: 13,
                  fontWeight: "400",
                  color: "#0f172a",
                  marginBottom: 2,
                }}
                numberOfLines={2}
              >
                {item.title}
              </Text>

              <View
                style={{
                  width: 35,
                  backgroundColor: "#e99c9525",
                  borderRadius: 4,
                  paddingHorizontal: 2,
                  marginBottom: 4,
                  borderWidth: 1,
                  borderColor: "#f4999365",
                  alignItems: "center",
                }}
              >
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <Star size={12} color="#ffd900" />
                  <Text
                    style={{ fontSize: 10, color: "#000000", marginLeft: 2 }}
                  >
                    4.8
                  </Text>
                </View>
              </View>

              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Text
                  style={{
                    fontSize: 15,
                    fontWeight: "900",
                    color: "#f44915",
                    marginBottom: 4,
                  }}
                >
                  ${item.price}
                </Text>
                <Text
                  style={{ fontWeight: 400, fontSize: 10, color: "#2f2f2f" }}
                >
                  10RB+ terjual
                </Text>
              </View>

              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  marginTop: 2,
                }}
              >
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    width: 50,
                    backgroundColor: "#84c9b3",
                    borderRadius: 4,
                    padding: 2,
                  }}
                >
                  <Van size={15} color={"#ffffff"} />
                  <Text
                    style={{ fontSize: 10, color: "#ffffff", marginLeft: 4 }}
                  >
                    Besok
                  </Text>
                </View>
                <Text style={{ fontSize: 10, color: "#c1b9b9", left: 2 }}>
                  |
                </Text>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    left:2
                  }}
                >
                  <MapPin size={12} color={"#c1b9b9"} />
                  <Text style={{ fontSize: 10, color: "#c1b9b9", left:2 }}>
                    KOTA JAKAR
                  </Text>
                </View>
                <Ellipsis color={"#c1b9b9"} size={20} style={{left: 10}} />
              </View>
            </View>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}
