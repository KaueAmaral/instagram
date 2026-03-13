import React from "react";
import { ScrollView } from "react-native";
import Post from "../components/Post";

export default function Home() {
  return (
    <ScrollView>

      <Post
        username="João Paulo"
        avatar="https://i.pinimg.com/564x/03/d3/86/03d386d8b7da2b2279f8df5b8f065446.jpg"
        image="https://love.doghero.com.br/wp-content/uploads/2018/12/golden-retriever-1.png"
        likes="1.245"
        caption="meu cachorro ai vey kk"
      />

      <Post
        username="Marlenne"
        avatar="https://static.vecteezy.com/ti/fotos-gratis/p1/7571471-bela-mulher-mais-velha-rindo-e-sorrindo-sorrindo-mulher-idosa-foto.jpg"
        image="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjc3YYe7sfiXc4mn1I3w6x2xb_HYVFmLFfaixZRVC6HR98lGK5_y66rbUEcMlGmvieZQC1LPwyMN-DTqWMY0pCSt23EaKbqHhw7mmMaJV5UgbPLXFsTiDlaDZpTvCAWg2K8mUpayUx6T4Ii/s640/Lauriete_Biscoiteira6.jpg"
        likes="23"
        caption="meu.bolo.de.chocolate"
      />

      <Post
        username="Carlos"
        avatar="https://img.freepik.com/fotos-gratis/homem-adulto-atraente-a-cruzar-os-bracos-e-a-sorrir_176420-18744.jpg?semt=ais_rp_progressive&w=740&q=80"
        image="https://img.freepik.com/fotos-gratis/homem-adulto-atraente-a-cruzar-os-bracos-e-a-sorrir_176420-18744.jpg?semt=ais_rp_progressive&w=740&q=80"
        likes="10"
        caption="foto nova de perfil"
      />

    </ScrollView>
  );
}
