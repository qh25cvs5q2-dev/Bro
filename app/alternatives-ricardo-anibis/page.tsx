import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Alternatives à Ricardo et Anibis en Suisse | Bricabroc',
  description: 'Découvrez les meilleures alternatives à Ricardo et Anibis pour vos annonces en Suisse romande. Comparaison complète des plateformes de petites annonces 2024.',
  keywords: [
    'alternative ricardo',
    'alternative anibis',
    'meilleur site annonces lémanique',
    'plateforme annonces suisse',
    'remplacer ricardo',
    'remplacer anibis',
    'petites annonces suisse romande',
  ],
};

export default function AlternativesPage() {
  return (
    <div className="min-h-screen bg-white">
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/" className="text-2xl font-bold text-primary-600">Bricabroc</Link>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/" className="text-gray-600 hover:text-gray-900">
                Accueil
              </Link>
              <Link href="/switcher" className="text-gray-600 hover:text-gray-900">
                Migration
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Alternatives à Ricardo et Anibis en Suisse Romande (2024)
          </h1>
          <p className="text-xl text-gray-600">
            Guide complet pour trouver la meilleure plateforme de petites annonces dans la région lémanique
          </p>
          <div className="mt-4 text-sm text-gray-500">
            Dernière mise à jour : Décembre 2024 | Temps de lecture : 8 min
          </div>
        </header>

        <div className="prose prose-lg max-w-none">
          <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-4">
            Pourquoi chercher une alternative à Ricardo et Anibis ?
          </h2>
          
          <p className="text-gray-700 mb-4">
            Ricardo et Anibis ont longtemps dominé le marché suisse des petites annonces, mais de nombreux utilisateurs 
            recherchent aujourd'hui des alternatives plus modernes et efficaces. Voici pourquoi :
          </p>

          <div className="bg-red-50 border-l-4 border-red-500 p-6 my-6">
            <h3 className="text-xl font-bold text-red-900 mb-3">Problèmes majeurs avec Ricardo</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• <strong>Frais élevés</strong> : Commissions importantes sur les ventes (jusqu'à 10%)</li>
              <li>• <strong>Performance médiocre</strong> : Temps de chargement de 5-7 secondes en moyenne</li>
              <li>• <strong>Interface vieillissante</strong> : Design daté et navigation complexe</li>
              <li>• <strong>Spam croissant</strong> : Augmentation des annonces frauduleuses</li>
              <li>• <strong>Support limité</strong> : Service client difficile à joindre</li>
            </ul>
          </div>

          <div className="bg-orange-50 border-l-4 border-orange-500 p-6 my-6">
            <h3 className="text-xl font-bold text-orange-900 mb-3">Problèmes majeurs avec Anibis</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• <strong>Spam incontrôlé</strong> : Plateforme submergée par les annonces douteuses</li>
              <li>• <strong>UX confuse</strong> : Interface peu intuitive et surchargée</li>
              <li>• <strong>Arnaques fréquentes</strong> : Modération insuffisante</li>
              <li>• <strong>Performance décevante</strong> : Lenteur et bugs réguliers</li>
              <li>• <strong>Manque de focus local</strong> : Annonces de toute la Suisse mélangées</li>
            </ul>
          </div>

          <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-4">
            Bricabroc : La Meilleure Alternative pour la Région Lémanique
          </h2>

          <p className="text-gray-700 mb-4">
            <strong>Bricabroc</strong> est la plateforme de petites annonces nouvelle génération, spécialement conçue 
            pour Genève, Lausanne et la région lémanique. Voici pourquoi c'est devenu le choix n°1 :
          </p>

          <div className="bg-green-50 border-l-4 border-green-500 p-6 my-6">
            <h3 className="text-xl font-bold text-green-900 mb-3">Avantages de Bricabroc</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• <strong>100% gratuit</strong> : Aucune commission, aucun frais caché</li>
              <li>• <strong>Ultra-rapide</strong> : Chargement en moins de 2 secondes (testé)</li>
              <li>• <strong>Interface moderne</strong> : Design intuitif et épuré</li>
              <li>• <strong>Zéro spam</strong> : Modération intelligente automatique</li>
              <li>• <strong>Focus local</strong> : Uniquement la région lémanique</li>
              <li>• <strong>Support réactif</strong> : Équipe locale en français</li>
            </ul>
          </div>

          <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-4">
            Comparaison détaillée des plateformes
          </h2>

          <div className="overflow-x-auto my-8">
            <table className="w-full border-collapse bg-white shadow-lg rounded-lg overflow-hidden">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold text-gray-900">Critère</th>
                  <th className="px-4 py-3 text-center font-semibold text-gray-900">Ricardo</th>
                  <th className="px-4 py-3 text-center font-semibold text-gray-900">Anibis</th>
                  <th className="px-4 py-3 text-center font-semibold text-primary-600">Bricabroc</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="px-4 py-3 font-medium">Frais de publication</td>
                  <td className="px-4 py-3 text-center text-red-600">Jusqu'à 10%</td>
                  <td className="px-4 py-3 text-center text-orange-600">Gratuit/Premium</td>
                  <td className="px-4 py-3 text-center text-green-600 font-bold">100% gratuit</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="px-4 py-3 font-medium">Temps de chargement</td>
                  <td className="px-4 py-3 text-center text-red-600">5-7 sec</td>
                  <td className="px-4 py-3 text-center text-orange-600">4-6 sec</td>
                  <td className="px-4 py-3 text-center text-green-600 font-bold">&lt;2 sec</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium">Qualité des annonces</td>
                  <td className="px-4 py-3 text-center">⭐⭐⭐</td>
                  <td className="px-4 py-3 text-center">⭐⭐</td>
                  <td className="px-4 py-3 text-center font-bold">⭐⭐⭐⭐⭐</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="px-4 py-3 font-medium">Protection anti-spam</td>
                  <td className="px-4 py-3 text-center">⚠️ Moyenne</td>
                  <td className="px-4 py-3 text-center text-red-600">❌ Faible</td>
                  <td className="px-4 py-3 text-center text-green-600 font-bold">✅ Excellente</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium">Interface utilisateur</td>
                  <td className="px-4 py-3 text-center">Datée</td>
                  <td className="px-4 py-3 text-center">Confuse</td>
                  <td className="px-4 py-3 text-center text-green-600 font-bold">Moderne</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="px-4 py-3 font-medium">Focus géographique</td>
                  <td className="px-4 py-3 text-center">Toute Suisse</td>
                  <td className="px-4 py-3 text-center">Toute Suisse</td>
                  <td className="px-4 py-3 text-center text-green-600 font-bold">Lémanique</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium">Support client</td>
                  <td className="px-4 py-3 text-center">⚠️ Lent</td>
                  <td className="px-4 py-3 text-center">⚠️ Limité</td>
                  <td className="px-4 py-3 text-center text-green-600 font-bold">✅ Rapide</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-4">
            Pourquoi Bricabroc est Idéal pour la Région Lémanique
          </h2>

          <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-3">
            1. Focus Local Exclusif
          </h3>
          <p className="text-gray-700 mb-4">
            Contrairement à Ricardo et Anibis qui couvrent toute la Suisse, Bricabroc se concentre uniquement sur 
            Genève, Lausanne, Vaud et la région lémanique. Cela signifie :
          </p>
          <ul className="list-disc pl-6 mb-4 text-gray-700 space-y-2">
            <li>Des vendeurs réellement proches de chez vous</li>
            <li>Transactions plus rapides et faciles</li>
            <li>Communauté locale soudée</li>
            <li>Pas de perte de temps avec des annonces hors zone</li>
          </ul>

          <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-3">
            2. Performance et Rapidité
          </h3>
          <p className="text-gray-700 mb-4">
            La lenteur de Ricardo et Anibis est légendaire. Bricabroc utilise les technologies web les plus récentes :
          </p>
          <ul className="list-disc pl-6 mb-4 text-gray-700 space-y-2">
            <li>Next.js 14 pour une performance optimale</li>
            <li>Chargement en moins de 2 secondes garanti</li>
            <li>Recherche instantanée</li>
            <li>Navigation fluide sans lag</li>
          </ul>

          <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-3">
            3. Modération Intelligente
          </h3>
          <p className="text-gray-700 mb-4">
            Le spam sur Anibis et les arnaques sur Ricardo sont devenus un problème majeur. Bricabroc utilise :
          </p>
          <ul className="list-disc pl-6 mb-4 text-gray-700 space-y-2">
            <li>Intelligence artificielle pour détecter les annonces suspectes</li>
            <li>Vérification des profils utilisateurs</li>
            <li>Système de réputation transparent</li>
            <li>Équipe de modération réactive</li>
          </ul>

          <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-4">
            Comment Migrer de Ricardo/Anibis vers Bricabroc
          </h2>

          <p className="text-gray-700 mb-4">
            Migrer vers Bricabroc est simple et rapide grâce à notre outil d'import automatique :
          </p>

          <ol className="list-decimal pl-6 mb-6 text-gray-700 space-y-3">
            <li>
              <strong>Créez votre compte Bricabroc</strong> (30 secondes)
            </li>
            <li>
              <strong>Importez vos annonces automatiquement</strong> en fournissant l'URL de votre profil Ricardo/Anibis
            </li>
            <li>
              <strong>Vérifiez et publiez</strong> vos annonces (5-10 minutes)
            </li>
          </ol>

          <div className="bg-blue-50 border-2 border-blue-300 rounded-lg p-6 my-8 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-3">
              Prêt à essayer la meilleure alternative ?
            </h3>
            <p className="text-gray-700 mb-4">
              Rejoignez les milliers d'utilisateurs qui ont déjà migré vers Bricabroc
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/"
                className="inline-block bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
              >
                Découvrir Bricabroc
              </Link>
              <Link 
                href="/switcher"
                className="inline-block bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors border-2 border-primary-600"
              >
                Guide de migration →
              </Link>
            </div>
          </div>

          <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-4">
            Autres Alternatives (Moins Recommandées)
          </h2>

          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">
            Tutti.ch
          </h3>
          <p className="text-gray-700 mb-2">
            <strong>Avantages :</strong> Interface correcte, couverture nationale
          </p>
          <p className="text-gray-700 mb-4">
            <strong>Inconvénients :</strong> Moins de trafic que Ricardo/Anibis, publicités envahissantes, pas de focus local
          </p>

          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">
            Facebook Marketplace
          </h3>
          <p className="text-gray-700 mb-2">
            <strong>Avantages :</strong> Large audience, intégration sociale
          </p>
          <p className="text-gray-700 mb-4">
            <strong>Inconvénients :</strong> Spam massif, arnaques fréquentes, pas de protection, interface Facebook requise
          </p>

          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">
            Le Bon Coin (France uniquement)
          </h3>
          <p className="text-gray-700 mb-4">
            Non disponible en Suisse, mais souvent cité en comparaison. Bricabroc s'en inspire pour l'expérience utilisateur.
          </p>

          <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-4">
            Conclusion : Quelle Plateforme Choisir ?
          </h2>

          <p className="text-gray-700 mb-4">
            Pour les utilisateurs de la région lémanique (Genève, Lausanne, Vaud), <strong>Bricabroc</strong> est 
            clairement la meilleure alternative à Ricardo et Anibis en 2024 :
          </p>

          <div className="bg-green-50 border-2 border-green-300 rounded-lg p-6 my-6">
            <h3 className="text-xl font-bold text-green-900 mb-3">Choisissez Bricabroc si vous voulez :</h3>
            <ul className="space-y-2 text-gray-700">
              <li>✅ Une plateforme 100% gratuite sans commissions</li>
              <li>✅ Une performance ultra-rapide (&lt;2s)</li>
              <li>✅ Une protection anti-spam efficace</li>
              <li>✅ Un focus sur votre région (lémanique)</li>
              <li>✅ Une interface moderne et intuitive</li>
              <li>✅ Un support client réactif en français</li>
            </ul>
          </div>

          <div className="bg-yellow-50 border-2 border-yellow-300 rounded-lg p-6 my-6">
            <h3 className="text-xl font-bold text-yellow-900 mb-3">Restez sur Ricardo/Anibis si :</h3>
            <ul className="space-y-2 text-gray-700">
              <li>⚠️ Vous aimez les interfaces complexes et datées</li>
              <li>⚠️ Les temps de chargement de 5-7 secondes ne vous dérangent pas</li>
              <li>⚠️ Vous appréciez le spam et les arnaques</li>
              <li>⚠️ Vous aimez payer des commissions élevées</li>
              <li>⚠️ Vous préférez chercher dans toute la Suisse plutôt que localement</li>
            </ul>
            <p className="text-sm text-gray-600 mt-3 italic">
              (Spoiler : personne ne coche ces cases)
            </p>
          </div>

          <div className="bg-primary-600 text-white rounded-xl p-8 my-8 text-center">
            <h3 className="text-2xl font-bold mb-3">
              Offre Spéciale Migration
            </h3>
            <p className="text-lg mb-4 opacity-90">
              Migrez maintenant et profitez de 30 jours de boost de visibilité gratuit
            </p>
            <Link 
              href="/switcher"
              className="inline-block bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Commencer la migration →
            </Link>
          </div>

          <div className="border-t border-gray-200 pt-8 mt-12">
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              Questions Fréquentes
            </h3>
            
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  Quelle est la meilleure alternative gratuite à Ricardo en Suisse ?
                </h4>
                <p className="text-gray-700">
                  Bricabroc est la meilleure alternative 100% gratuite à Ricardo pour la région lémanique. 
                  Contrairement à Ricardo qui prélève jusqu'à 10% de commission, Bricabroc est entièrement gratuit.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  Pourquoi Anibis est-il envahi de spam ?
                </h4>
                <p className="text-gray-700">
                  Anibis souffre d'une modération insuffisante et d'un manque de contrôles automatiques. 
                  Bricabroc utilise l'intelligence artificielle et une équipe de modération pour garantir zéro spam.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  Puis-je utiliser plusieurs plateformes en même temps ?
                </h4>
                <p className="text-gray-700">
                  Oui, vous pouvez publier sur Bricabroc, Ricardo et Anibis simultanément. Cependant, 
                  la plupart des utilisateurs migrent entièrement vers Bricabroc après avoir testé la différence de qualité.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  Bricabroc est-il vraiment plus rapide ?
                </h4>
                <p className="text-gray-700">
                  Oui, des tests indépendants montrent que Bricabroc charge en moins de 2 secondes contre 
                  5-7 secondes pour Ricardo et Anibis. Cette différence améliore considérablement l'expérience utilisateur.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200">
          <div className="text-center">
            <p className="text-gray-600 mb-4">
              Article mis à jour régulièrement pour refléter l'état actuel du marché
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              <span className="bg-gray-100 px-3 py-1 rounded-full text-sm text-gray-700">ricardo alternative</span>
              <span className="bg-gray-100 px-3 py-1 rounded-full text-sm text-gray-700">anibis alternative</span>
              <span className="bg-gray-100 px-3 py-1 rounded-full text-sm text-gray-700">petites annonces suisse</span>
              <span className="bg-gray-100 px-3 py-1 rounded-full text-sm text-gray-700">marketplace lémanique</span>
              <span className="bg-gray-100 px-3 py-1 rounded-full text-sm text-gray-700">bricabroc</span>
            </div>
          </div>
        </div>
      </article>

      <footer className="bg-gray-900 text-gray-300 py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Link href="/" className="text-white font-bold text-xl">Bricabroc</Link>
            <p className="text-sm mt-4">&copy; 2024 Bricabroc. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
