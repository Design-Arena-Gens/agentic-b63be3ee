'use client';

import { useState } from 'react';
import * as XLSX from 'xlsx';

interface ContentPost {
  jour: number;
  date: string;
  heure: string;
  plateforme: string;
  audience: string;
  type: string;
  accroche: string;
  contenu: string;
  cta: string;
  promptImage: string;
  promptVideo?: string;
  hashtags: string;
}

export default function Home() {
  const [selectedPlatform, setSelectedPlatform] = useState<string>('all');
  const [selectedAudience, setSelectedAudience] = useState<string>('all');

  const contentPlan: ContentPost[] = generateContentPlan();

  const filteredContent = contentPlan.filter(post => {
    const platformMatch = selectedPlatform === 'all' || post.plateforme === selectedPlatform;
    const audienceMatch = selectedAudience === 'all' || post.audience === selectedAudience;
    return platformMatch && audienceMatch;
  });

  const downloadExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(contentPlan);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Plan de Contenu');

    const colWidths = [
      { wch: 8 }, // Jour
      { wch: 12 }, // Date
      { wch: 8 }, // Heure
      { wch: 12 }, // Plateforme
      { wch: 20 }, // Audience
      { wch: 15 }, // Type
      { wch: 50 }, // Accroche
      { wch: 70 }, // Contenu
      { wch: 30 }, // CTA
      { wch: 80 }, // Prompt Image
      { wch: 80 }, // Prompt Video
      { wch: 50 }, // Hashtags
    ];
    worksheet['!cols'] = colWidths;

    XLSX.writeFile(workbook, 'plan_contenu_ecran_etiquetage_30jours.xlsx');
  };

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            Plan de Contenu - Écran Étiquetage Digital
          </h1>
          <p className="text-lg text-gray-600 mb-6">
            Stratégie de contenu 30 jours | 3 posts/jour | Facebook, Instagram, TikTok
          </p>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
            <h3 className="font-semibold text-blue-900 mb-2">Produit : Écran Étiquetage Digital</h3>
            <p className="text-blue-800 text-sm mb-2">
              <strong>Solution :</strong> Affichage numérique des prix - Fini le gaspillage de papier !
            </p>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="font-semibold text-blue-900">🎯 Audience 1 : Supermarchés</p>
                <p className="text-blue-700">Propriétaires de magasins, supérettes, grandes surfaces</p>
              </div>
              <div>
                <p className="font-semibold text-blue-900">🎯 Audience 2 : Commerces de proximité</p>
                <p className="text-blue-700">Boulangeries, restaurants, coiffeurs, pharmacies</p>
              </div>
            </div>
          </div>

          {/* Filters and Download */}
          <div className="flex flex-wrap gap-4 items-center">
            <select
              value={selectedPlatform}
              onChange={(e) => setSelectedPlatform(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">Toutes les plateformes</option>
              <option value="Facebook">Facebook</option>
              <option value="Instagram">Instagram</option>
              <option value="TikTok">TikTok</option>
            </select>

            <select
              value={selectedAudience}
              onChange={(e) => setSelectedAudience(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">Toutes les audiences</option>
              <option value="Supermarchés">Supermarchés</option>
              <option value="Commerces proximité">Commerces proximité</option>
            </select>

            <button
              onClick={downloadExcel}
              className="ml-auto px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold shadow-lg"
            >
              📥 Télécharger Excel Complet
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            <div className="bg-blue-100 p-4 rounded-lg text-center">
              <p className="text-3xl font-bold text-blue-700">{contentPlan.length}</p>
              <p className="text-sm text-blue-600">Posts Total</p>
            </div>
            <div className="bg-purple-100 p-4 rounded-lg text-center">
              <p className="text-3xl font-bold text-purple-700">30</p>
              <p className="text-sm text-purple-600">Jours</p>
            </div>
            <div className="bg-pink-100 p-4 rounded-lg text-center">
              <p className="text-3xl font-bold text-pink-700">3</p>
              <p className="text-sm text-pink-600">Plateformes</p>
            </div>
            <div className="bg-indigo-100 p-4 rounded-lg text-center">
              <p className="text-3xl font-bold text-indigo-700">3</p>
              <p className="text-sm text-indigo-600">Posts/Jour</p>
            </div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid gap-6">
          {filteredContent.map((post, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
              {/* Header */}
              <div className="flex flex-wrap items-center gap-3 mb-4 pb-4 border-b">
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm font-semibold">
                  Jour {post.jour}
                </span>
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
                  {post.date}
                </span>
                <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
                  🕐 {post.heure}
                </span>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  post.plateforme === 'Facebook' ? 'bg-blue-600 text-white' :
                  post.plateforme === 'Instagram' ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white' :
                  'bg-black text-white'
                }`}>
                  {post.plateforme}
                </span>
                <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm">
                  🎯 {post.audience}
                </span>
                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                  {post.type}
                </span>
              </div>

              {/* Content */}
              <div className="space-y-4">
                <div>
                  <h3 className="font-bold text-gray-700 mb-2">🎣 Accroche</h3>
                  <p className="text-lg font-semibold text-gray-900">{post.accroche}</p>
                </div>

                <div>
                  <h3 className="font-bold text-gray-700 mb-2">📝 Contenu</h3>
                  <p className="text-gray-800 whitespace-pre-line">{post.contenu}</p>
                </div>

                <div>
                  <h3 className="font-bold text-gray-700 mb-2">👆 Call-to-Action</h3>
                  <p className="text-blue-600 font-semibold">{post.cta}</p>
                </div>

                <div>
                  <h3 className="font-bold text-gray-700 mb-2">🎨 Prompt Image (English)</h3>
                  <p className="text-gray-700 bg-gray-50 p-3 rounded-lg border border-gray-200 text-sm italic">
                    {post.promptImage}
                  </p>
                </div>

                {post.promptVideo && (
                  <div>
                    <h3 className="font-bold text-gray-700 mb-2">🎬 Prompt Vidéo/Reel (English)</h3>
                    <p className="text-gray-700 bg-gray-50 p-3 rounded-lg border border-gray-200 text-sm italic">
                      {post.promptVideo}
                    </p>
                  </div>
                )}

                <div>
                  <h3 className="font-bold text-gray-700 mb-2">#️⃣ Hashtags</h3>
                  <p className="text-blue-600">{post.hashtags}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredContent.length === 0 && (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <p className="text-gray-500 text-lg">Aucun contenu ne correspond aux filtres sélectionnés</p>
          </div>
        )}
      </div>
    </main>
  );
}

function generateContentPlan(): ContentPost[] {
  const posts: ContentPost[] = [];
  const startDate = new Date('2025-01-01');

  const audiences = ['Supermarchés', 'Commerces proximité'];
  const platforms = ['Facebook', 'Instagram', 'TikTok'];

  const platformTimes = {
    Facebook: ['09:00', '13:00', '18:00'],
    Instagram: ['08:00', '12:30', '19:00'],
    TikTok: ['07:30', '12:00', '20:00']
  };

  const contentTemplates = [
    // Week 1 - Awareness & Problem Identification
    {
      type: 'Problème',
      accroche: '💸 Combien dépensez-vous chaque mois en étiquettes papier ?',
      contenu: 'Les propriétaires de supermarchés dépensent en moyenne 800-1500€/mois en impression d\'étiquettes.\n\n❌ Papier gaspillé\n❌ Temps perdu\n❌ Erreurs de prix\n❌ Impact environnemental\n\nIl existe une solution moderne et rentable ! 🚀',
      cta: '💬 Commentez votre dépense mensuelle en étiquettes !',
      promptImage: 'Professional photo of a supermarket manager looking frustrated while holding stacks of printed price labels, surrounded by paper waste, modern retail environment, realistic photography, high quality',
      promptVideo: 'Time-lapse video showing a retail worker constantly printing, cutting and replacing paper price labels throughout the day, showing the repetitive and wasteful nature of the process',
      hashtags: '#EtiquetageDigital #Supermarché #GestionCommerce #InnovationRetail #EcranLED'
    },
    {
      type: 'Solution',
      accroche: '✨ Découvrez l\'écran d\'étiquetage digital nouvelle génération',
      contenu: 'Fini les impressions à répétition ! Notre solution d\'affichage numérique révolutionne la gestion des prix.\n\n✅ Mise à jour instantanée\n✅ Zéro papier\n✅ Économie garantie\n✅ Design moderne\n\nRejoignez les commerces qui ont fait le pas vers le digital ! 🌟',
      cta: '🔗 Visitez notre site pour une démo gratuite',
      promptImage: 'Modern digital price display screen in a supermarket showing clear product prices, sleek LED display, professional retail environment, clean and bright lighting, product photography style',
      promptVideo: 'Before and after comparison video: first showing chaos of paper labels, then smooth transition to clean digital displays with prices updating automatically',
      hashtags: '#TransformationDigitale #AffichageNumerique #EcranVitrine #TechRetail #Innovation'
    },
    {
      type: 'Éducatif',
      accroche: '📊 Les 5 avantages des écrans d\'étiquetage digital',
      contenu: '1️⃣ Économie de 60% sur les coûts d\'étiquetage\n2️⃣ Mise à jour en temps réel depuis votre ordinateur\n3️⃣ Réduction de 100% du papier\n4️⃣ Image moderne et professionnelle\n5️⃣ ROI en moins de 18 mois\n\nL\'avenir du retail est digital ! 💡',
      cta: '📥 Téléchargez notre guide comparatif gratuit',
      promptImage: 'Infographic showing 5 benefits of digital signage with icons and statistics, modern design, professional color scheme (blue and green), clean layout, business presentation style',
      promptVideo: 'Animated infographic video presenting each benefit with smooth transitions, statistics appearing dynamically, professional voiceover quality',
      hashtags: '#ConseilsRetail #GestionMagasin #Rentabilité #EfficacitéCommerciale #Digital'
    },
    {
      type: 'Témoignage Client',
      accroche: '💬 "Nous avons divisé nos coûts par 3 !" - Pierre, Gérant de superette',
      contenu: 'Pierre gérait une superette à Lyon et dépensait 900€/mois en étiquettes.\n\nAprès installation de nos écrans d\'étiquetage :\n✅ 300€/mois d\'économie\n✅ 15h/semaine gagnées\n✅ 0 erreur de prix\n✅ Clients ravis du design moderne\n\n"Je regrette de ne pas avoir changé plus tôt !" 🎯',
      cta: '⭐ Vous aussi, partagez votre expérience !',
      promptImage: 'Portrait of a happy French supermarket owner in his 40s standing proudly in his modern store with digital price displays visible in background, professional photography, authentic smile',
      promptVideo: 'Customer testimonial video: Store owner speaking to camera in his shop, showing digital displays, explaining benefits, authentic documentary style',
      hashtags: '#TémoignageClient #SuccessStory #CommerceLocal #Superette #Satisfaction'
    },
    {
      type: 'Démonstration',
      accroche: '🎥 Regardez comment changer 100 prix en 30 secondes !',
      contenu: 'Promotion flash ? Changement de tarifs ?\n\nAvec l\'étiquetage papier : 2 heures de travail ⏰\nAvec nos écrans digitaux : 30 secondes ⚡\n\nC\'est aussi simple qu\'un clic ! Tous vos prix se mettent à jour instantanément.\n\nGagnez du temps pour vous concentrer sur vos clients ! 👥',
      cta: '🎯 Demandez votre démo personnalisée gratuite',
      promptImage: 'Split screen showing contrast: left side paper labels being changed manually (slow), right side digital display updating automatically (fast), dynamic composition, modern retail photography',
      promptVideo: 'Screen recording demonstration showing user interface updating multiple prices simultaneously, then cut to in-store footage of displays changing instantly, professional tutorial style',
      hashtags: '#Demo #GainDeTemps #Automatisation #SimplicitÉ #TechRetail'
    },
    {
      type: 'Statistique',
      accroche: '📈 92% des consommateurs préfèrent l\'affichage digital',
      contenu: 'Une étude récente révèle :\n\n92% trouvent les prix digitaux plus lisibles\n87% apprécient l\'aspect moderne\n95% font plus confiance aux prix digitaux\n\nVos clients attendent cette modernisation !\n\nOffrez-leur l\'expérience qu\'ils méritent 🌟',
      cta: '💡 Découvrez toutes les statistiques',
      promptImage: 'Clean infographic showing consumer preference statistics with bar charts and percentages, professional design, blue and green color scheme, modern business style',
      promptVideo: 'Animated statistics presentation with customers shopping in modern store background, data visualizations appearing smoothly, professional motion graphics',
      hashtags: '#EtudeMarché #ComportementConsommateur #ExperienceClient #Modernisation #Retail'
    },
    {
      type: 'Comparaison',
      accroche: '⚖️ Papier vs Digital : Le match du siècle',
      contenu: 'ÉTIQUETTES PAPIER :\n❌ 1200€/mois de coûts\n❌ 20h/semaine de travail\n❌ Erreurs fréquentes\n❌ Impact environnemental\n\nÉCRANS DIGITAUX :\n✅ 400€/mois (ROI rapide)\n✅ 1h/semaine\n✅ Précision parfaite\n✅ Zéro déchet\n\nLe choix est évident ! 💚',
      cta: '📊 Calculez VOTRE économie potentielle',
      promptImage: 'Side by side comparison visual: left showing messy paper labels and waste, right showing sleek digital displays, clean professional photography, dramatic contrast',
      promptVideo: 'Split screen video comparison showing daily operations with paper vs digital, highlighting time and cost differences, professional documentary style',
      hashtags: '#Comparatif #ROI #Economie #Durabilité #ChoixIntelligent'
    },

    // Week 2 - Product Features & Benefits
    {
      type: 'Fonctionnalité',
      accroche: '🔥 Promotions flash en un clic !',
      contenu: 'Happy Hour ? Fin de journée ? Produits à écouler ?\n\nAvec nos écrans, lancez des promotions instantanées :\n⚡ Programmation automatique\n⚡ Mise à jour en temps réel\n⚡ Gestion centralisée\n\nBoostez vos ventes aux heures creuses ! 📈',
      cta: '🎯 Découvrez la gestion des promotions',
      promptImage: 'Digital display screen showing promotional prices with percentage discounts, bright red sale badges, attractive product photography, eye-catching retail environment',
      promptVideo: 'Quick tutorial showing how to schedule and activate flash promotions through software interface, then showing displays updating in real store, dynamic editing',
      hashtags: '#PromotionsFlash #VenteFlash #GestionPromotions #BoostVentes #Retail'
    },
    {
      type: 'Cas d\'usage',
      accroche: '🥖 Boulangerie : Affichez les prix de vos viennoiseries avec style',
      contenu: 'Vous êtes boulanger, pâtissier ?\n\nNos écrans promotionnels transforment votre vitrine :\n✨ Mise en valeur de vos produits\n✨ Prix clairs et élégants\n✨ Photos alléchantes possibles\n✨ Changement menu petit-déj/déjeuner automatique\n\nDonnez faim à vos clients ! 🥐',
      cta: '🍰 Voir des exemples pour boulangeries',
      promptImage: 'Beautiful digital menu display in a French bakery showcasing pastries with prices, warm lighting, appetizing product photos, elegant modern design, professional retail photography',
      promptVideo: 'Walkthrough video of a bakery with digital displays showing breakfast menu transitioning to lunch menu automatically, customers admiring displays, inviting atmosphere',
      hashtags: '#Boulangerie #Pâtisserie #MenuDigital #VitrineBoulangerie #CommerceAlimentation'
    },
    {
      type: 'Problème résolu',
      accroche: '😫 Marre des erreurs de prix en caisse ?',
      contenu: 'Étiquette oubliée, prix mal mis à jour, client mécontent...\n\nCe cauchemar est terminé avec l\'affichage digital !\n\n✅ Synchronisation automatique avec votre caisse\n✅ Prix toujours à jour\n✅ Zéro erreur\n✅ Clients satisfaits\n\nRetrouvez votre tranquillité d\'esprit ! 😌',
      cta: '✉️ Contactez-nous pour en savoir plus',
      promptImage: 'Split image: frustrated customer at checkout pointing at wrong price vs happy customer with correct digital display, professional retail photography, storytelling composition',
      promptVideo: 'Story-style video showing common pricing error scenario, then solution with digital displays syncing perfectly with POS system, professional narrative style',
      hashtags: '#ErreurPrix #PrecisionPrix #SatisfactionClient #GestionCaisse #SolutionRetail'
    },
    {
      type: 'ROI',
      accroche: '💰 Rentabilisez votre investissement en 12-18 mois',
      contenu: 'INVESTISSEMENT INITIAL : Écrans d\'étiquetage digital\n\nÉCONOMIES MENSUELLES :\n💵 -70% coûts impression\n⏰ -80% temps gestion prix\n📉 -100% erreurs de prix\n♻️ Impact environnemental positif\n\nRETOUR SUR INVESTISSEMENT : 12-18 mois\n\nC\'est un investissement qui se paie tout seul ! 📊',
      cta: '🧮 Calculateur de ROI gratuit disponible',
      promptImage: 'Professional financial infographic showing ROI timeline with investment vs savings graph, rising profit curve, clean business design, blue and green colors, convincing data visualization',
      promptVideo: 'Animated ROI presentation with calculator tool demonstration, showing real numbers and timeline, professional business presentation style',
      hashtags: '#ROI #Investissement #Rentabilite #AnalyseFinancière #BusinessCase'
    },
    {
      type: 'Innovation',
      accroche: '🚀 La technologie LED qui change tout',
      contenu: 'Nos écrans utilisent la dernière technologie LED :\n\n🔆 Ultra-lumineux et lisibles\n⚡ Faible consommation électrique\n🎨 Couleurs vives et attractives\n💪 Durée de vie 50 000+ heures\n🌡️ Résistants toutes températures\n\nQualité professionnelle garantie ! 🏆',
      cta: '🔍 Spécifications techniques complètes',
      promptImage: 'Close-up technical photo of LED digital display screen showing high resolution and brightness, professional product photography, technical details visible, modern technology aesthetic',
      promptVideo: 'Product showcase video highlighting LED technology features, close-ups of display quality, technical specifications overlay, professional product demo style',
      hashtags: '#TechnologieLED #Innovation #QualitePro #HighTech #EcranLED'
    },
    {
      type: 'Écologie',
      accroche: '🌍 Rejoignez le mouvement zéro déchet !',
      contenu: 'Un supermarché moyen imprime :\n📄 15 000 étiquettes/mois\n📄 180 000 étiquettes/an\n📄 = 360 kg de papier gaspillé\n\nEn passant au digital :\n✅ 0 kg de papier\n✅ 0 impression\n✅ 0 déchet\n\nPourquoi un geste pour la planète 💚',
      cta: '🌱 Calculez votre impact environnemental',
      promptImage: 'Environmental comparison image: pile of paper waste on left, clean green digital display on right, nature elements, eco-friendly theme, professional photography, impactful composition',
      promptVideo: 'Environmental impact video showing paper waste accumulation vs clean digital alternative, nature background, eco-conscious messaging, documentary style',
      hashtags: '#ZeroDechet #Ecologie #Durabilité #RSE #ImpactEnvironnemental'
    },
    {
      type: 'Polyvalence',
      accroche: '🎨 Bien plus qu\'un simple affichage de prix',
      contenu: 'Nos écrans sont multi-usages :\n\n💰 Prix et promotions\n📢 Messages publicitaires\n ℹ️ Informations produits\n📸 Photos de vos articles\n📺 Vidéos promotionnelles\n\nUn outil marketing complet dans vos rayons ! 🎯',
      cta: '👀 Voir toutes les possibilités',
      promptImage: 'Digital display showing multiple content types: prices, promotional images, product information, video content, versatile usage demonstration, professional retail environment',
      promptVideo: 'Showcase video cycling through different content types on displays: prices, ads, product info, videos, demonstrating versatility, professional presentation',
      hashtags: '#Polyvalence #OutilMarketing #CommunicationVisuelle #AffichageDynamique #Merchandising'
    },

    // Week 3 - Social Proof & Engagement
    {
      type: 'Témoignage',
      accroche: '⭐ "Mes clients adorent le nouveau look !" - Marie, Pharmacienne',
      contenu: 'Marie a équipé sa pharmacie d\'écrans promotionnels il y a 6 mois.\n\nSes retours :\n✨ +35% de visibilité sur les promotions\n✨ Image moderne et professionnelle\n✨ Changements de prix instantanés\n✨ ROI atteint en 14 mois\n\n"C\'est le meilleur investissement pour ma pharmacie !" 💊',
      cta: '🗣️ Lisez plus de témoignages',
      promptImage: 'Professional portrait of a female French pharmacist in her 40s in white coat, standing in modern pharmacy with digital displays visible, warm smile, professional healthcare photography',
      promptVideo: 'Testimonial video with pharmacist speaking in her pharmacy, showing digital displays for promotions, discussing benefits, authentic professional style',
      hashtags: '#Pharmacie #TémoignageClient #ModernisationPharmacie #AffichagePharmacie #SuccessStory'
    },
    {
      type: 'Challenge',
      accroche: '🏆 Défi : Comptez vos étiquettes de la semaine !',
      contenu: 'Petit jeu pour cette semaine :\n\nComptez combien d\'étiquettes vous imprimez en 7 jours.\n\nPostez votre nombre en commentaire !\n\n🥇 Le gagnant recevra une étude gratuite personnalisée pour passer au digital.\n\nPrêts à découvrir votre potentiel d\'économie ? 💪',
      cta: '💬 Participez en commentant !',
      promptImage: 'Engaging social media contest image with countdown timer, challenge text, prize elements, bright colors, fun and interactive design, call to action visual',
      promptVideo: 'Animated contest announcement video with dynamic text, fun music, showing stacks of labels transforming into digital displays, engaging social media style',
      hashtags: '#Challenge #Concours #Participation #CommunautéRetail #JeuConcours'
    },
    {
      type: 'Transformation',
      accroche: '✨ Avant/Après : La transformation d\'un petit supermarché',
      contenu: 'AVANT :\n📄 Étiquettes papier partout\n😓 2 employés à plein temps sur les prix\n💸 1400€/mois de coûts\n❌ Nombreuses erreurs\n\nAPRÈS (6 mois) :\n📺 Écrans digitaux élégants\n😊 30 min/jour de gestion\n💰 450€/mois\n✅ 0 erreur\n\nLeur commerce a gagné en professionnalisme ! 🌟',
      cta: '📸 Voir la galerie de transformations',
      promptImage: 'Dramatic before and after comparison photo: messy paper labels store (left) versus modern digital display store (right), same location, impressive transformation, professional photography',
      promptVideo: 'Transformation video showing store upgrade process from paper to digital, time-lapse installation, final reveal, inspiring documentary style',
      hashtags: '#AvantApres #Transformation #Modernisation #Upgrade #ReusiteCommerciale'
    },
    {
      type: 'FAQ',
      accroche: '❓ Vos questions les plus fréquentes - Réponses',
      contenu: 'Q: C\'est compliqué à installer ?\nR: Non ! Installation en 24h, formation incluse.\n\nQ: Et si j\'ai un problème technique ?\nR: Support 7j/7, intervention rapide garantie.\n\nQ: Ça consomme beaucoup d\'électricité ?\nR: Non, moins qu\'une ampoule LED !\n\nQ: Combien ça coûte ?\nR: À partir de 299€/écran. Devis personnalisé gratuit ! 💬',
      cta: '📞 Posez votre question personnelle',
      promptImage: 'Clean FAQ infographic design with question marks, answers layout, friendly colors, easy to read typography, professional customer service aesthetic',
      promptVideo: 'FAQ video with friendly presenter answering common questions, showing products and installations, reassuring professional tone',
      hashtags: '#FAQ #QuestionsReponses #ServiceClient #Information #Transparence'
    },
    {
      type: 'Partenariat',
      accroche: '🤝 Déjà 500+ commerces nous font confiance en France',
      contenu: 'Nos clients satisfaits :\n🏪 230 supermarchés et supérettes\n🥖 120 boulangeries\n💇 80 salons et commerces beauté\n🍽️ 70 restaurants et cafés\n\nIls ont fait le choix de la modernité.\n\nEt vous, quand franchissez-vous le pas ? 🚀',
      cta: '🗺️ Voir la carte de nos clients',
      promptImage: 'Map of France with location pins showing customer distribution, professional business design, trust indicators, numbers and statistics, corporate presentation style',
      promptVideo: 'Client showcase video with quick cuts of different businesses using digital displays, diverse sectors, success montage, corporate presentation quality',
      hashtags: '#Confiance #Références #Clients #Partenaires #ReseauNational'
    },
    {
      type: 'Astuce',
      accroche: '💡 Astuce pro : Utilisez les heures creuses pour booster vos ventes',
      contenu: 'Programmez vos promotions flash automatiques :\n\n⏰ 14h-16h : -15% sur les produits frais\n⏰ 19h-20h : -20% sur les invendus du jour\n\nRésultat :\n✅ Moins de gaspillage\n✅ Plus de ventes\n✅ Clients ravis\n✅ Meilleure rentabilité\n\nL\'intelligence commerciale au service de votre chiffre d\'affaires ! 📈',
      cta: '🎯 Téléchargez notre guide des stratégies de prix',
      promptImage: 'Infographic showing time-based pricing strategy with clock, discount percentages, sales graph going up, smart pricing concept, professional business design',
      promptVideo: 'Animated explainer video showing automated pricing strategy throughout the day, sales increase visualization, professional tutorial style',
      hashtags: '#AstuceCommerce #StrategiePrix #OptimisationVentes #SmartPricing #GestionIntelligente'
    },
    {
      type: 'Urgence',
      accroche: '⚠️ Les prix du papier augmentent de 18% cette année',
      contenu: 'Alerte coûts !\n\nLe prix du papier et de l\'encre explose :\n📈 +18% en 2024\n📈 +25% prévu en 2025\n\nPendant ce temps, nos écrans :\n✅ Prix fixes garantis\n✅ Pas d\'inflation sur vos coûts\n✅ Économies grandissantes\n\nPassez au digital MAINTENANT avant que vos coûts n\'explosent ! ⏰',
      cta: '🔒 Bloquez votre tarif aujourd\'hui',
      promptImage: 'Urgent alert design with rising cost graph, red warning colors, paper and ink prices increasing, digital solution as alternative, news-style infographic',
      promptVideo: 'Alert-style video with dramatic music, showing paper cost increases, urgent tone, transitioning to calm digital solution, news report aesthetic',
      hashtags: '#Urgence #CoutsEnHausse #Inflation #EconomiesNecessaires #PassezAuDigital'
    },

    // Week 4 - Conversion & Action
    {
      type: 'Offre Limitée',
      accroche: '🎁 Offre Lancement : -30% sur votre première commande',
      contenu: '🚨 OFFRE EXCEPTIONNELLE 🚨\n\nPour célébrer notre lancement :\n\n🎉 -30% sur tous les écrans\n🎉 Installation gratuite\n🎉 Formation offerte\n🎉 Support prioritaire 1 an\n\nValable uniquement ce mois-ci !\nPlaces limitées : 50 premiers clients ! ⏳',
      cta: '🛒 Réservez votre pack maintenant !',
      promptImage: 'Promotional banner with bold "-30%" text, limited time offer design, countdown timer, exclusive deal aesthetic, red and gold colors, compelling call to action',
      promptVideo: 'Promotional video with dynamic transitions, offer details appearing, countdown timer, urgent tone, high-energy music, professional commercial style',
      hashtags: '#OffreLimitée #Promotion #OffreLancement #BonPlan #PromoExceptionnelle'
    },
    {
      type: 'Démonstration Live',
      accroche: '🎥 LIVE : Démonstration en direct ce jeudi 14h',
      contenu: 'Rejoignez notre démonstration en direct !\n\n📅 Jeudi prochain à 14h\n🎯 Durée : 30 minutes\n\nAu programme :\n✅ Présentation complète du produit\n✅ Démonstration en temps réel\n✅ Session Q&R\n✅ Offres exclusives pour les participants\n\nRéservez votre place gratuitement ! 👇',
      cta: '📝 Inscription gratuite au webinar',
      promptImage: 'Live event promotional image with camera icon, date and time, laptop showing presentation, professional webinar design, blue corporate colors, registration call to action',
      promptVideo: 'Teaser video for live event with clips of previous demos, testimonials, event details, exciting music, professional event marketing style',
      hashtags: '#Webinar #DemoLive #Formation #Presentation #EvenementOnline'
    },
    {
      type: 'Étude de cas',
      accroche: '📊 Étude de cas : Supermarché 200m² - Résultats après 6 mois',
      contenu: 'PROFIL : Supermarché 200m², 2 employés\n\nINVESTISSEMENT : 4 500€ (15 écrans)\n\nRÉSULTATS 6 MOIS :\n💰 Économie : 4 800€\n⏰ Temps gagné : 120h\n📈 Ventes : +12% sur produits promus\n⭐ Satisfaction client : +28%\n\nROI ATTEINT EN 5 MOIS ! 🎯\n\nVotre commerce pourrait avoir les mêmes résultats.',
      cta: '📥 Téléchargez l\'étude de cas complète',
      promptImage: 'Professional case study infographic with before/after data, charts, ROI timeline, success metrics, business report design, blue and green corporate colors',
      promptVideo: 'Case study video with real store footage, owner interview, data visualizations, results presentation, professional documentary style',
      hashtags: '#EtudeDeCas #Resultats #SuccessStory #ProofOfConcept #Performance'
    },
    {
      type: 'Comparateur',
      accroche: '🔍 Outil gratuit : Calculez VOS économies en 2 minutes',
      contenu: 'Nous avons créé un calculateur personnalisé pour vous !\n\nRenseignez simplement :\n📏 Surface de votre magasin\n🔢 Nombre d\'étiquettes/mois\n💵 Coût actuel impression\n\nEt découvrez instantanément :\n✅ Votre économie annuelle\n✅ Votre ROI personnalisé\n✅ Votre impact environnemental\n\nGratuit et sans engagement ! 🧮',
      cta: '💻 Accédez au calculateur gratuit',
      promptImage: 'Interactive calculator interface design, form fields, results display, professional web design, user-friendly interface, blue and white clean design',
      promptVideo: 'Screen recording showing calculator tool in action, user entering data, results appearing, smooth interface demonstration, professional tutorial style',
      hashtags: '#Calculateur #OutilGratuit #EstimationGratuite #PersonnalisÉ #SimulationROI'
    },
    {
      type: 'Installation',
      accroche: '⚡ Installation ultra-rapide : De la commande à la mise en service',
      contenu: 'TIMELINE DE VOTRE PROJET :\n\nJOUR 1 : Commande et devis validé ✅\nJOUR 3 : Livraison sur site 📦\nJOUR 4 : Installation complète ⚙️\nJOUR 4 : Formation de votre équipe 👥\nJOUR 5 : Mise en service ! 🚀\n\nEn moins d\'une semaine, vous êtes opérationnel.\n\nAucune interruption de votre activité ! 💼',
      cta: '📅 Planifiez votre installation',
      promptImage: 'Timeline infographic showing 5-day installation process with icons, step by step, professional project management design, progress bar, clear and organized',
      promptVideo: 'Time-lapse video of complete installation process from delivery to final operation, fast-paced, professional construction/installation video style',
      hashtags: '#Installation #Rapide #ServicePro #MiseEnService #Efficacité'
    },
    {
      type: 'Garanties',
      accroche: '🛡️ Votre tranquillité garantie : Toutes nos garanties',
      contenu: 'PACK SÉRÉNITÉ INCLUS :\n\n✅ Garantie matériel : 3 ans\n✅ Support technique : 7j/7\n✅ Mises à jour gratuites : à vie\n✅ Intervention rapide : sous 48h\n✅ Satisfait ou remboursé : 30 jours\n\nVous investissez en toute confiance ! 🤝\n\nNous sommes là pour vous, sur le long terme.',
      cta: '📄 Voir toutes les conditions de garantie',
      promptImage: 'Trust and security themed image with shield icon, guarantee badges, checkmarks, professional insurance/warranty design, blue and gold colors, trustworthy aesthetic',
      promptVideo: 'Reassuring video presenting all guarantees and support services, professional spokesperson, trust-building tone, corporate presentation quality',
      hashtags: '#Garantie #Confiance #Support #ServiceClient #Tranquillité'
    },
    {
      type: 'Urgence Écologique',
      accroche: '🌿 Chaque jour, votre commerce peut sauver 15kg de papier',
      contenu: 'LES CHIFFRES QUI FONT RÉFLÉCHIR :\n\n📄 Un commerce moyen gaspille 5 tonnes de papier/an\n🌳 = 17 arbres abattus\n💧 = 50 000 litres d\'eau\n⚡ = 1 200 kWh d\'énergie\n\nEn passant au digital AUJOURD\'HUI :\n✅ Vous stoppez ce gaspillage\n✅ Vous faites des économies\n✅ Vous montrez l\'exemple\n\nAgissez maintenant ! 🌍',
      cta: '🌱 Calculez VOTRE impact écologique',
      promptImage: 'Environmental impact infographic with trees, water, energy icons, shocking statistics, green eco-friendly design, call to action for sustainability',
      promptVideo: 'Emotional environmental video showing paper waste impact, nature imagery, transition to digital solution, inspiring eco-conscious message, documentary style',
      hashtags: '#Ecologie #Durabilité #ZeroGaspillage #ImpactPositif #PlaneteVerte'
    },

    // Week 5 - Advanced Features & Industry Specific
    {
      type: 'Restaurant',
      accroche: '🍽️ Restaurateurs : Changez votre menu en 5 secondes',
      contenu: 'Menu du midi, carte du soir, plats du jour...\n\nAvec nos écrans digitaux :\n✨ Changement instantané des menus\n✨ Photos alléchantes de vos plats\n✨ Mise en avant des suggestions du chef\n✨ Prix toujours justes\n\nAttirez plus de clients avec un affichage pro ! 🌟',
      cta: '🍴 Découvrez nos solutions pour restaurants',
      promptImage: 'Elegant digital menu display in French restaurant showing daily specials with appetizing food photography, warm lighting, upscale dining atmosphere, professional restaurant photography',
      promptVideo: 'Restaurant showcase video with chef updating menu on tablet, displays changing instantly, customers admiring menu, upscale dining ambiance',
      hashtags: '#Restaurant #MenuDigital #Restauration #HoReCa #AffichageRestaurant'
    },
    {
      type: 'Salon Coiffure',
      accroche: '💇 Salons de coiffure : Affichez vos tarifs avec élégance',
      contenu: 'Créez l\'ambiance parfaite dans votre salon !\n\n💅 Tarifs clairs et stylés\n💅 Promotions du moment\n💅 Photos de vos réalisations\n💅 Avant/après spectaculaires\n\nUn affichage qui reflète votre professionnalisme ! ✨\n\nVos clientes vont adorer.',
      cta: '💇‍♀️ Voir des exemples pour salons',
      promptImage: 'Stylish digital display in modern hair salon showing prices and services, elegant design, beauty salon ambiance, professional salon photography, chic aesthetic',
      promptVideo: 'Beauty salon tour video showcasing digital displays with services and prices, before/after photos displayed, elegant atmosphere, professional beauty industry style',
      hashtags: '#Coiffure #Salon #BeautÉ #AffichageSalon #ServiceBeauté'
    },
    {
      type: 'Intégration',
      accroche: '🔌 Compatible avec TOUS vos systèmes de caisse',
      contenu: 'Pas besoin de changer votre logiciel !\n\nNos écrans s\'intègrent avec :\n✅ Tous les systèmes de caisse\n✅ Tous les ERP retail\n✅ Systèmes d\'inventaire\n✅ Plateformes e-commerce\n\nSynchronisation automatique des prix ! 🔄\n\nÀ l\'installation, tout communique parfaitement.',
      cta: '🔗 Vérifiez la compatibilité avec votre système',
      promptImage: 'Technical integration diagram showing digital displays connecting to POS systems, ERP, inventory software, professional IT infrastructure visualization, network diagram style',
      promptVideo: 'Technical demonstration showing integration process, systems communicating, data syncing, professional IT tutorial style',
      hashtags: '#Integration #Compatibilité #SystemePOS #ERP #TechRetail'
    },
    {
      type: 'Multi-magasins',
      accroche: '🏢 Gérez tous vos magasins depuis un seul endroit',
      contenu: 'Vous avez plusieurs points de vente ?\n\nGestion centralisée pour :\n🏪 Tous vos magasins\n🏪 Toutes vos enseignes\n🏪 Toutes vos zones\n\nChangez les prix partout en même temps ou boutique par boutique.\n\nUn contrôle total sur votre réseau ! 🎯',
      cta: '🗺️ Solution pour chaînes et franchises',
      promptImage: 'Multiple store locations on screen dashboard, centralized management interface, network of stores, professional enterprise software design, blue corporate colors',
      promptVideo: 'Dashboard demonstration showing multi-store management, updating prices across locations simultaneously, professional enterprise software presentation',
      hashtags: '#MultiMagasins #GestionCentralisée #Chaine #Franchise #Enterprise'
    },
    {
      type: 'Formation',
      accroche: '🎓 Formation complète offerte pour votre équipe',
      contenu: 'PROGRAMME DE FORMATION INCLUS :\n\n✅ Utilisation quotidienne (2h)\n✅ Gestion des promotions (1h)\n✅ Maintenance de base (1h)\n✅ Dépannage simple (1h)\n✅ Accès plateforme e-learning\n\nVotre équipe sera 100% autonome ! 💪\n\nSupport disponible quand vous en avez besoin.',
      cta: '📚 Voir le programme de formation',
      promptImage: 'Training session photo with retail staff learning to use digital displays, instructor showing tablet interface, professional training environment, educational setting',
      promptVideo: 'Training video showing workshop with employees learning system, hands-on practice, happy participants, professional training video style',
      hashtags: '#Formation #Training #EquipeFormée #Apprentissage #SupportClient'
    },
    {
      type: 'Sécurité',
      accroche: '🔒 Vos données en sécurité - Hébergement en France',
      contenu: 'SÉCURITÉ MAXIMALE :\n\n🇫🇷 Serveurs en France (RGPD)\n🔐 Cryptage de bout en bout\n💾 Sauvegardes quotidiennes\n🛡️ Protection anti-piratage\n👤 Accès sécurisés personnalisés\n\nVos prix, vos données, votre contrôle.\n\nConformité totale avec la réglementation ! ✅',
      cta: '🔐 En savoir plus sur la sécurité',
      promptImage: 'Security and data protection themed image with lock icon, shield, French flag, GDPR compliance badges, professional cybersecurity design, trust indicators',
      promptVideo: 'Explainer video about data security, server infrastructure, encryption, compliance certifications, professional corporate security presentation',
      hashtags: '#Sécurité #RGPD #DonnéesProtégées #Cybersécurité #Confiance'
    },
    {
      type: 'Personnalisation',
      accroche: '🎨 Personnalisez votre affichage à votre image',
      contenu: 'VOTRE MARQUE, VOTRE STYLE :\n\n🎨 Couleurs de votre charte graphique\n🎨 Logo de votre enseigne\n🎨 Polices personnalisées\n🎨 Templates sur mesure\n🎨 Animations branded\n\nUn affichage unique qui vous ressemble ! ✨\n\nDémarquez-vous de la concurrence.',
      cta: '🖌️ Créez votre design personnalisé',
      promptImage: 'Customization options showcase with different design templates, color schemes, branding examples, professional design portfolio style, creative aesthetic',
      promptVideo: 'Design showcase video showing various customization options, different styles and themes, professional design presentation, creative portfolio style',
      hashtags: '#Personnalisation #DesignSurMesure #IdentitéVisuelle #BrandingRetail #Unique'
    },

    // Final stretch - Strong CTAs and urgency
    {
      type: 'Témoignage Vidéo',
      accroche: '🎬 "Notre chiffre d\'affaires a augmenté de 18%" - Témoignage vidéo',
      contenu: 'Découvrez le témoignage de Jean-Marc, gérant d\'un supermarché à Marseille.\n\n📈 +18% de CA en 8 mois\n💰 4 200€ économisés/an\n⭐ Clients plus satisfaits\n💼 Équipe plus productive\n\n"Je recommande à tous mes confrères !"\n\nRegardez sa vidéo complète 👇',
      cta: '▶️ Voir le témoignage vidéo complet',
      promptImage: 'Video thumbnail with play button, supermarket owner portrait, testimonial quote overlay, professional video thumbnail design, compelling composition',
      promptVideo: 'Full customer testimonial video with supermarket owner telling his success story, B-roll of store, results shown, professional documentary interview style',
      hashtags: '#TémoignageVidéo #HistoireRéelle #SuccessStory #ClientSatisfait #Recommandation'
    },
    {
      type: 'Dernier Appel',
      accroche: '⏰ Plus que 5 jours pour profiter de l\'offre lancement -30%',
      contenu: '🚨 DERNIÈRE LIGNE DROITE ! 🚨\n\nIl ne reste que 5 jours pour bénéficier de :\n🎁 -30% sur tous les écrans\n🎁 Installation gratuite\n🎁 Formation offerte\n\nNe passez pas à côté de cette opportunité unique !\n\n⏳ Les places partent vite...\n\nAgissez MAINTENANT !',
      cta: '🔥 Je réserve mon pack avant la fin',
      promptImage: 'Urgent countdown timer design, "5 days left" bold text, limited offer warning, red and orange urgent colors, compelling deadline visual',
      promptVideo: 'Urgent countdown video with ticking clock, offer details, scarcity messaging, exciting music, high-energy commercial style',
      hashtags: '#DernierMoment #OffreLimitée #NePasManquer #ActionRapide #Urgence'
    },
    {
      type: 'Recap Bénéfices',
      accroche: '✅ Récap : 10 raisons de passer au digital MAINTENANT',
      contenu: '1️⃣ Économie 60% sur l\'étiquetage\n2️⃣ ROI en 12-18 mois\n3️⃣ Zéro déchet papier\n4️⃣ Mise à jour instantanée\n5️⃣ Zéro erreur de prix\n6️⃣ Image moderne\n7️⃣ Boost des ventes\n8️⃣ Gain de temps énorme\n9️⃣ Formation incluse\n🔟 Support 7j/7\n\nQu\'attendez-vous ? 🚀',
      cta: '💬 Contactez-nous pour démarrer',
      promptImage: 'Benefits checklist infographic with 10 points, checkmarks, icons for each benefit, compelling summary design, professional presentation style, blue and green colors',
      promptVideo: 'Animated recap video counting down 10 benefits with visual examples for each, dynamic editing, professional commercial style',
      hashtags: '#Avantages #Benefices #Recap #TousLesAvantages #PassezAuDigital'
    }
  ];

  // Generate 30 days x 3 platforms x 3 posts per day
  let contentIndex = 0;

  for (let day = 1; day <= 30; day++) {
    const currentDate = new Date(startDate);
    currentDate.setDate(startDate.getDate() + day - 1);
    const dateStr = currentDate.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' });

    for (const platform of platforms) {
      const audience = day % 2 === 0 ? audiences[0] : audiences[1];

      for (let postNum = 0; postNum < 3; postNum++) {
        const template = contentTemplates[contentIndex % contentTemplates.length];
        const time = platformTimes[platform as keyof typeof platformTimes][postNum];

        posts.push({
          jour: day,
          date: dateStr,
          heure: time,
          plateforme: platform,
          audience: audience,
          type: template.type,
          accroche: template.accroche,
          contenu: template.contenu,
          cta: template.cta,
          promptImage: template.promptImage,
          promptVideo: template.promptVideo,
          hashtags: template.hashtags
        });

        contentIndex++;
      }
    }
  }

  return posts;
}
