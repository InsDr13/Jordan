"use client";

import React from "react";
import { Timeline } from "@/components/ui/timeline";

export function ProcessSection() {
const timelineData = [
  {
    title: "01",
    date: "Analyse & Programmation",
    content: (
      <div className="space-y-4">
        <h4 className="font-harmond text-2xl md:text-3xl font-bold text-white">
          Études Préliminaires & Site
        </h4>
        <p className="font-nohemi text-base text-white/60 max-w-lg">
          Tout projet d'envergure commence par une analyse rigoureuse du contexte. J'évalue les contraintes du site et les besoins programmatiques pour poser les bases d'une architecture durable.
        </p>
        <ul className="space-y-2 font-nohemi text-sm text-white/50">
          <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue" />Levé topographique et analyse bioclimatique </li>
          <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue" />Vérification des normes urbanistiques et CNOA </li>
          <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue" />Élaboration du programme architectural </li>
        </ul>
      </div>
    ),
  },
  {
    title: "02",
    date: "Conception & BIM",
    content: (
      <div className="space-y-4">
        <h4 className="font-harmond text-2xl md:text-3xl font-bold text-white">
          Développement & Maquette Numérique
        </h4>
        <p className="font-nohemi text-base text-white/60 max-w-lg">
          J'intègre la technologie BIM dès la phase de conception. Cette approche permet une coordination parfaite entre les différents corps d'état et optimise la performance du futur bâtiment.
        </p>
        <ul className="space-y-2 font-nohemi text-sm text-white/50">
          <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue" />Modélisation intelligente sous Revit / ArchiCAD </li>
          <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue" />Plans d'avant-projet sommaire (APS) et définitif (APD) </li>
          <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue" />Coordination technique et détection de conflits </li>
        </ul>
      </div>
    ),
  },
  {
    title: "03",
    date: "Visualisation & Dossier",
    content: (
      <div className="space-y-4">
        <h4 className="font-harmond text-2xl md:text-3xl font-bold text-white">
          Rendus & Permis de Construire
        </h4>
        <p className="font-nohemi text-base text-white/60 max-w-lg">
          Je produis les pièces graphiques et administratives nécessaires à la validation du projet. La visualisation 3D sert ici à valider les choix esthétiques et techniques avec précision.
        </p>
        <ul className="space-y-2 font-nohemi text-sm text-white/50">
          <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue" />Imageries photoréalistes et simulations de lumière </li>
          <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue" />Constitution du dossier de demande de permis </li>
          <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue" />Élaboration du cahier des charges techniques (CCTP) </li>
        </ul>
      </div>
    ),
  },
  {
    title: "04",
    date: "Exécution & Suivi",
    content: (
      <div className="space-y-4">
        <h4 className="font-harmond text-2xl md:text-3xl font-bold text-white">
          Direction des Travaux & Livraison
        </h4>
        <p className="font-nohemi text-base text-white/60 max-w-lg">
          En tant que co-fondateur d'Aksanti Habitat, je supervise l'exécution pour garantir la fidélité au concept initial et le respect des délais, jusqu'à la remise des clés.
        </p>
        <ul className="space-y-2 font-nohemi text-sm text-white/50">
          <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue" />Suivi de chantier et gestion des entreprises </li>
          <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue" />Contrôle de conformité et qualité des matériaux </li>
          <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue" />Réception de l'ouvrage et levée des réserves </li>
        </ul>
      </div>
    ),
  },
];
  return (
    <section
	  id="process"
	  className="relative min-h-screen w-full py-32 md:py-48 bg-black"
	>
	  {/* Background gradient */}
	  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-blue/[0.02] to-transparent" />

	  <div className="swiss-container relative z-10">
		{/* Section header */}
		{/* Section header */}
		<div className="mb-16 md:mb-24 max-w-7xl mx-auto px-4 md:px-8 lg:px-10">
		  <div>
			<span className="font-nohemi text-xs font-medium uppercase tracking-[0.3em] text-white/40 block mb-4">
			  Rigueur Technique & Innovation BIM
			</span>
			<h2 className="font-harmond text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6">
			  Mon Processus
			</h2>
			<p className="font-nohemi text-lg text-white/50 max-w-xl">
			  Une approche d'ingénierie architecturale certifiée qui intègre la méthodologie BIM pour transformer 
			  des visions durables en infrastructures réelles, alliant conformité normative 
			  et excellence constructive.
			</p>
		  </div>
		</div>

		{/* Timeline */}
		<Timeline data={timelineData} />
	  </div>
	</section>
  );
}
