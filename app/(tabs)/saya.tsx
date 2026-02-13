import {
  BriefcaseBusiness,
  ChevronRight,
  CirclePoundSterling,
  CircleQuestionMark,
  Clock3,
  Coins,
  Crown,
  Handbag,
  Headset,
  Heart,
  MessageCircleMore,
  Package,
  Settings,
  ShieldCheck,
  ShoppingCart,
  Star,
  Store,
  Ticket,
  TvMinimalPlay,
  Utensils,
  Van,
  Vibrate,
  Wallet,
  WalletMinimal,
} from "lucide-react-native";
import React from "react";
import { Image, ScrollView, Text, View } from "react-native";

export default function saya() {
  return (
    <ScrollView>
      <View style={{ width: "100%", height: 240, backgroundColor: "#f44915" }}>
        <View
          style={{
            width: "33%",
            height: 30,
            flexDirection: "column",
            justifyContent: "center",
            backgroundColor: "#ffffff",
            marginTop: 50,
            padding: 5,
            borderTopRightRadius: 15,
            borderBottomRightRadius: 15,
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center", gap: 5 }}>
            <Store size={20} />
            <Text style={{ fontSize: 12, fontWeight: "400" }}>Toko Saya</Text>
            <ChevronRight size={20} />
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
          <Settings size={"20"} color={"#ffffff"} />
          <ShoppingCart size={"20"} color={"#ffffff"} />
          <MessageCircleMore size={"20"} color={"#ffffff"} />
        </View>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 15,
            marginTop: 50,
            marginLeft: 16,
          }}
        >
          <Image
            source={require("../../assets/images/profile.jpg")}
            style={{
              width: 55,
              height: 55,
              borderRadius: 25,
              position: "absolute",
            }}
          />
          <View style={{ marginLeft: 70 }}>
            <Text style={{ fontWeight: "500", fontSize: 16, color: "#ffffff" }}>
              glennn_
            </Text>
            <View style={{ flexDirection: "row", gap: 10, marginTop: 5 }}>
              <Text style={{ color: "#ffffff", fontSize: 12 }}>
                24 Pengikut
              </Text>
              <Text style={{ color: "#ffffff", fontSize: 12 }}>
                9 Mengikuti
              </Text>
            </View>
          </View>
        </View>
        <View
          style={{
            width: 350,
            height: 40,
            backgroundColor: "#ffdfd5",
            borderTopLeftRadius: 9,
            borderTopRightRadius: 9,
            top: 28,
            left: 20,
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <View
            style={{
              width: 80,
              height: 40,
              backgroundColor: "#ffae4bbb",
              borderTopLeftRadius: 9,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Crown size={16} color={"#ffffff"} />
            <Text
              style={{
                marginLeft: 5,
                fontSize: 12,
                fontWeight: "bold",
                color: "#ffffff",
              }}
            >
              VIP
            </Text>
          </View>
          <Text
            style={{
              color: "#000000",
              fontSize: 12,
              marginLeft: 10,
              marginTop: 1,
              fontWeight: "500",
            }}
          >
            Dapatkan Extra Diskon 20% Setiap Hari
          </Text>
          <ChevronRight size={20} color={"#f449158e"} style={{ left: 20 }} />
        </View>
      </View>
      <View style={{ backgroundColor: "#ffffff", height: 253 }}>
        <View>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              left: 16,
              top: 20,
            }}
          >
            <Text style={{ fontWeight: "400", fontSize: 13 }}>
              Pesanan Saya
            </Text>
            <Text style={{ marginLeft: 120, fontWeight: "400", fontSize: 13 }}>
              Lihat Riwayat Pesanan
            </Text>
            <ChevronRight
              size={20}
              color={"#d7d3d3"}
              style={{ top: 2, left: 10 }}
            />
          </View>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-around",
              marginTop: 50,
            }}
          >
            <View>
              <Wallet size={30} style={{ left: 10 }} />
              <Text style={{ fontSize: 10, marginTop: 5 }}>Belum Bayar</Text>
            </View>
            <View>
              <Package size={30} style={{ left: 6 }} />
              <Text style={{ fontSize: 10, marginTop: 5 }}>Dikemas</Text>
            </View>
            <View>
              <Van size={30} style={{ left: 2 }} />
              <Text style={{ fontSize: 10, marginTop: 5 }}>Dikirim</Text>
            </View>
            <View>
              <Star size={30} style={{ left: 16 }} />
              <Text style={{ fontSize: 10, marginTop: 5 }}>Beri Penilayan</Text>
            </View>
          </View>
        </View>
        <View style={{ marginTop: 10 }}>
          <Text style={{ color: "#d1d1d15c" }}>
            ____________________________________________________________
          </Text>
        </View>
        <View style={{ flexDirection: "row", gap: 10, left: 16, top: 10 }}>
          <View>
            <Vibrate size={25} color={"#84c9b3"} />
          </View>
          <Text
            style={{ color: "#000000", fontWeight: 400, fontSize: 14, top: 3 }}
          >
            Pulsa, Tagihan & Tiket
          </Text>
          <Text
            style={{
              color: "#f449158e",
              fontWeight: 400,
              fontSize: 14,
              top: 3,
              left: 100,
            }}
          >
            Diskon $50
          </Text>
          <ChevronRight
            size={20}
            color={"#f449158e"}
            style={{ top: 2, left: 90 }}
          />
        </View>
        <View style={{ marginTop: 10 }}>
          <Text style={{ color: "#d1d1d15c" }}>
            ____________________________________________________________
          </Text>
        </View>
        <View style={{ flexDirection: "row", gap: 10, left: 16, top: 10 }}>
          <View>
            <Utensils size={25} color={"#f449158e"} />
          </View>
          <Text
            style={{ color: "#000000", fontWeight: 400, fontSize: 14, top: 3 }}
          >
            ShopeeFood
          </Text>
          <Text
            style={{
              color: "#f449158e",
              fontWeight: 400,
              fontSize: 14,
              top: 3,
              left: 152,
            }}
          >
            Gratis Ongkir
          </Text>
          <ChevronRight
            size={20}
            color={"#f449158e"}
            style={{ top: 2, left: 140 }}
          />
        </View>
      </View>
      <View style={{ backgroundColor: "#ffffff", height: 230, marginTop: 10 }}>
        <View>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              left: 16,
              top: 20,
            }}
          >
            <Text style={{ fontWeight: "400", fontSize: 13 }}>Dompet Saya</Text>
          </View>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-around",
              marginTop: 50,
            }}
          >
            <View>
              <Wallet size={30} style={{ left: 10 }} />
              <Text style={{ fontSize: 10, marginTop: 5 }}>Belum Bayar</Text>
              <Text
                style={{
                  fontSize: 9,
                  fontWeight: "400",
                  color: "#f449158e",
                  left: 20,
                }}
              >
                $1.9
              </Text>
            </View>
            <View>
              <Coins size={30} style={{ left: 6 }} />
              <Text style={{ fontSize: 10, marginTop: 5 }}>Koin Shopee</Text>
              <Text
                style={{
                  fontSize: 9,
                  fontWeight: "400",
                  color: "#f449158e",
                  left: 10,
                }}
              >
                Gratis $2!
              </Text>
            </View>
            <View>
              <Ticket size={30} style={{ left: 10 }} />
              <Text style={{ fontSize: 10, marginTop: 5 }}>Voucher Saya</Text>
              <Text
                style={{
                  fontSize: 9,
                  fontWeight: "400",
                  color: "#f449158e",
                  left: 5,
                }}
              >
                50+ Voucher
              </Text>
            </View>
            <View>
              <WalletMinimal size={30} style={{ left: 16 }} />
              <Text style={{ fontSize: 10, marginTop: 5 }}>App ShopeePay</Text>
              <Text
                style={{
                  fontSize: 9,
                  fontWeight: "400",
                  color: "#f449158e",
                  left: 2,
                }}
              >
                Check in s.d. $30
              </Text>
            </View>
          </View>
        </View>
        <View
          style={{
            width: 350,
            height: 60,
            backgroundColor: "#ffdfd5",
            borderRadius: 9,
            top: 28,
            left: 20,
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginLeft: 8,
            }}
          >
            <View>
              <Text
                style={{ fontWeight: "bold", fontSize: 14, color: "#f44915" }}
              >
                Verifikasi Shopee
              </Text>
              <Text style={{ fontSize: 12 }}>
                Verifikasi akunmu sekarang, dapatkan Diskon 100%!
              </Text>
            </View>
            <View
              style={{
                width: 50,
                height: 30,
                marginLeft: 8,
                backgroundColor: "#f44915",
                borderRadius: 5,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Text
                style={{ fontSize: 10, color: "#ffffff", textAlign: "center" }}
              >
                Verifikasi Akun
              </Text>
            </View>
          </View>
        </View>
      </View>
      <View
        style={{
          width: "100%",
          height: 230,
          backgroundColor: "#ffffff",
          marginTop: 10,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            left: 16,
            top: 20,
          }}
        >
          <Text style={{ fontWeight: "400", fontSize: 13 }}>Keuangan</Text>
          <Text style={{ marginLeft: 200, fontWeight: "400", fontSize: 13 }}>
            Lihat Semua
          </Text>
          <ChevronRight
            size={20}
            color={"#d7d3d3"}
            style={{ top: 2, left: 10 }}
          />
        </View>
        <View
          style={{
            flexDirection: "row",
            gap: 5,
            marginTop: 40,
            justifyContent: "center",
          }}
        >
          <View
            style={{
              borderRadius: 10,
              backgroundColor: "#ffffff",
              height: 80,
              width: 190,
              borderWidth: 1,
              borderColor: "#dcdcdc",
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                marginTop: 15,
              }}
            >
              <WalletMinimal size={25} color={"#f44915"} />
              <View>
                <Text style={{ fontWeight: "400", fontSize: 12 }}>
                  SPayLater
                </Text>
                <Text style={{ fontSize: 10, color: "#f449158e" }}>
                  Cicilan pasti 0% + Diskon{"\n"}$30
                </Text>
              </View>
              <ChevronRight size={20} color={"#d7d3d3"} />
            </View>
          </View>
          <View
            style={{
              borderRadius: 10,
              backgroundColor: "#ffffff",
              height: 80,
              width: 190,
              borderWidth: 1,
              borderColor: "#dcdcdc",
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                marginTop: 15,
              }}
            >
              <Coins size={25} color={"#f44915"} />
              <View>
                <Text style={{ fontWeight: "400", fontSize: 12 }}>
                  SPinjaman
                </Text>
                <Text style={{ fontSize: 10, color: "#f449158e" }}>
                  Pinjaman Pertama Bunga{"\n"}Harian 0.06%
                </Text>
              </View>
              <ChevronRight size={20} color={"#d7d3d3"} />
            </View>
          </View>
        </View>
        <View
          style={{
            flexDirection: "row",
            gap: 5,
            marginTop: 5,
            justifyContent: "center",
          }}
        >
          <View
            style={{
              borderRadius: 10,
              backgroundColor: "#ffffff",
              height: 80,
              width: 190,
              borderWidth: 1,
              borderColor: "#dcdcdc",
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                marginTop: 15,
              }}
            >
              <CirclePoundSterling size={25} color={"#f44915"} />
              <View>
                <Text style={{ fontWeight: "400", fontSize: 12 }}>SeaBank</Text>
                <Text style={{ fontSize: 10, color: "#f449158e" }}>
                  Gratis Transfer Antar Bank
                </Text>
              </View>
              <ChevronRight size={20} color={"#d7d3d3"} />
            </View>
          </View>
          <View
            style={{
              borderRadius: 10,
              backgroundColor: "#ffffff",
              height: 80,
              width: 190,
              borderWidth: 1,
              borderColor: "#dcdcdc",
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                marginTop: 15,
              }}
            >
              <ShieldCheck size={25} color={"#f44915"} />
              <View>
                <Text style={{ fontWeight: "400", fontSize: 12 }}>
                  Asuransi
                </Text>
                <Text style={{ fontSize: 10, color: "#f449158e" }}>
                  Dapatkan pertanggungan{"\n"}$100 bebas biaya
                </Text>
              </View>
              <ChevronRight size={20} color={"#d7d3d3"} />
            </View>
          </View>
        </View>
      </View>

      <View
        style={{
          width: "100%",
          height: 255,
          backgroundColor: "#ffffff",
          marginTop: 10,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            left: 16,
            top: 20,
          }}
        >
          <Text style={{ fontWeight: "400", fontSize: 13 }}>
            Verifikasi Akun
          </Text>
          <Text style={{ marginLeft: 175, fontWeight: "400", fontSize: 13 }}>
            Lihat Semua
          </Text>
          <ChevronRight
            size={20}
            color={"#d7d3d3"}
            style={{ top: 2, left: 10 }}
          />
        </View>
        <View
          style={{
            flexDirection: "row",
            gap: 5,
            marginTop: 40,
            justifyContent: "center",
          }}
        >
          <View
            style={{
              borderRadius: 10,
              backgroundColor: "#ffffff",
              height: 60,
              width: 190,
              borderWidth: 1,
              borderColor: "#dcdcdc",
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                marginTop: 10,
              }}
            >
              <BriefcaseBusiness size={25} color={"#f44915"} />
              <View>
                <Text style={{ fontWeight: "400", fontSize: 14 }}>
                  Shopee Affilieate{"\n"}Program
                </Text>
              </View>
              <ChevronRight size={20} color={"#d7d3d3"} />
            </View>
          </View>
          <View
            style={{
              borderRadius: 10,
              backgroundColor: "#ffffff",
              height: 60,
              width: 190,
              borderWidth: 1,
              borderColor: "#dcdcdc",
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                marginTop: 15,
              }}
            >
              <Heart size={25} color={"#f44915"} />
              <View>
                <Text style={{ fontWeight: "400", fontSize: 14 }}>
                  Favorite Saya
                </Text>
              </View>
              <ChevronRight size={20} color={"#d7d3d3"} />
            </View>
          </View>
        </View>
        <View
          style={{
            flexDirection: "row",
            gap: 5,
            marginTop: 5,
            justifyContent: "center",
          }}
        >
          <View
            style={{
              borderRadius: 10,
              backgroundColor: "#ffffff",
              height: 60,
              width: 190,
              borderWidth: 1,
              borderColor: "#dcdcdc",
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                marginTop: 10,
              }}
            >
              <TvMinimalPlay size={25} color={"#f44915"} />
              <View>
                <Text style={{ fontWeight: "400", fontSize: 14 }}>
                  Live dan Video
                </Text>
              </View>
              <ChevronRight size={20} color={"#d7d3d3"} />
            </View>
          </View>
          <View
            style={{
              borderRadius: 10,
              backgroundColor: "#ffffff",
              height: 60,
              width: 190,
              borderWidth: 1,
              borderColor: "#dcdcdc",
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                marginTop: 10,
              }}
            >
              <Crown size={25} color={"#f44915"} />
              <View>
                <Text style={{ fontWeight: "400", fontSize: 14 }}>
                  ShopeeVIP
                </Text>
              </View>
              <ChevronRight size={20} color={"#d7d3d3"} />
            </View>
          </View>
        </View>
        <View
          style={{
            flexDirection: "row",
            gap: 5,
            marginTop: 5,
            justifyContent: "center",
          }}
        >
          <View
            style={{
              borderRadius: 10,
              backgroundColor: "#ffffff",
              height: 60,
              width: 190,
              borderWidth: 1,
              borderColor: "#dcdcdc",
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                marginTop: 10,
              }}
            >
              <Clock3 size={25} color={"#1b78db"} />
              <View>
                <Text style={{ fontWeight: "400", fontSize: 14 }}>
                  Terakhir Dilihat
                </Text>
              </View>
              <ChevronRight size={20} color={"#d7d3d3"} />
            </View>
          </View>
          <View
            style={{
              borderRadius: 10,
              backgroundColor: "#ffffff",
              height: 60,
              width: 190,
              borderWidth: 1,
              borderColor: "#dcdcdc",
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                marginTop: 10,
              }}
            >
              <Handbag size={25} color={"#fbff2b"} />
              <View>
                <Text style={{ fontWeight: "400", fontSize: 14 }}>
                  Beli Lagi
                </Text>
              </View>
              <ChevronRight size={20} color={"#d7d3d3"} />
            </View>
          </View>
        </View>
      </View>
      <View style={{ backgroundColor: "#ffffff", height: 140, marginTop: 10, marginBottom: 40 }}>
        <View>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              left: 16,
              top: 20,
            }}
          >
            <Text style={{ fontWeight: "400", fontSize: 13 }}>Bantuan</Text>
          </View>
        </View>
        <View style={{ flexDirection: "row", gap: 10, left: 16, top: 30 }}>
          <View>
            <CircleQuestionMark size={25} color={"#000000"} />
          </View>
          <Text
            style={{ color: "#000000", fontWeight: 400, fontSize: 14, top: 3 }}
          >
            Pusat Bantuan
          </Text>
          <ChevronRight
            size={20}
            color={"#d7d3d3"}
            style={{ top: 2, left: 200 }}
          />
        </View>
        <View style={{ marginTop: 25 }}>
          <Text style={{ color: "#d1d1d15c" }}>
            ____________________________________________________________
          </Text>
        </View>
        <View style={{ flexDirection: "row", gap: 10, left: 16, top: 10 }}>
          <View>
            <Headset size={25} color={"#000000"} />
          </View>
          <Text
            style={{ color: "#000000", fontWeight: 400, fontSize: 14, top: 3 }}
          >
            Chat Dengan Shopee
          </Text>
          <ChevronRight
            size={20}
            color={"#d7d3d3"}
            style={{ top: 2, left: 160 }}
          />
        </View>
      </View>
    </ScrollView>
  );
}
