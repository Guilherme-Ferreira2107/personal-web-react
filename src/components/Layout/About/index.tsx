"use client";

import loadable from "@loadable/component";
import { useInView } from "react-intersection-observer";
import Image from "next/image";

import perfil from "@/assets/perfil_1.webp";

import {
  WrapperAbout,
  ContentAbout,
  ContentImage,
  ContentImageMobile,
} from "./styles";

const TitleComponent = loadable(() => import("../../UI/Title"));

export const About: React.FC = () => {
  const { ref, inView } = useInView({
    threshold: 0,
  });

  return (
    <WrapperAbout id="about">
      <TitleComponent title="SOBRE" titleSpan="MIM" />

      {/* versão mobile */}
      <ContentImageMobile>
        <Image
          src={perfil}
          alt="Guilherme Santos"
          className="perfil-image"
          width={220}
          height={220}
          priority={false}
        />
      </ContentImageMobile>

      <ContentAbout ref={ref}>
        <div>
          <p className={inView ? "animation" : ""}>
            Desenvolvedor há mais de 14 anos, hoje Tech Lead do time de
            inovação com IA na Lello, onde trabalho com LLMs, RAG, MCP e
            agentes.
            <br />
            <br />
            <span>{"["}React, Next.js, TypeScript, Node.js e NestJS{"]"}</span>
            <br />
            <br />
            Já atuei na BRQ (Banco BV), no Grupo Boticário e na Virta.
            <br />
            <br />
            Também sou fundador da M3 Digital Solutions, onde crio sites,
            automações e atendentes com IA para pequenas e médias empresas.
          </p>
        </div>

        {/* versão desktop */}
        <ContentImage>
          <Image
            src={perfil}
            alt="Guilherme Santos"
            className="perfil-image"
            width={280}
            height={280}
            priority={false}
          />
        </ContentImage>
      </ContentAbout>
    </WrapperAbout>
  );
};
