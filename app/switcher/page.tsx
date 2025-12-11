import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Migrer de Ricardo & Anibis vers Bricabroc | Guide Complet',
  description: 'Guide complet pour migrer vos annonces de Ricardo ou Anibis vers Bricabroc. Import automatique, configuration en un clic, zéro perte de données.',
  keywords: [
    'migrer ricardo bricabroc',
    'migrer anibis bricabroc',
    'alternative ricardo',
    'alternative anibis',
    'import annonces ricardo',
    'transfert annonces anibis',
  ],
};

export default function SwitcherPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50">
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/" className="text-2xl font-bold text-primary-600">Bricabroc</Link>
              <span className="ml-3 text-sm text-gray-500 hidden sm:inline">Simple. Modern. Local.</span>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/" className="text-gray-600 hover:text-gray-900">
                Accueil
              </Link>
              <button className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors">
                Commencer la migration
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main>
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="text-center mb-12">
            <div className="inline-block mb-4 px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
              ✨ Migration simplifiée
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Quittez Ricardo & Anibis en 3 étapes
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Transférez vos annonces vers Bricabroc en quelques minutes. Import automatique, configuration simplifiée, zéro perte de données.
            </p>
          </div>

          <div className="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-6 mb-12">
            <div className="flex items-start">
              <div className="text-3xl mr-4">💡</div>
              <div>
                <h3 className="font-bold text-lg text-yellow-900 mb-2">Pourquoi migrer maintenant ?</h3>
                <ul className="text-gray-700 space-y-2">
                  <li>• Ricardo augmente ses frais de 15% en 2024</li>
                  <li>• Anibis est submergé par le spam et les arnaques</li>
                  <li>• Les deux plateformes perdent des utilisateurs chaque mois</li>
                  <li>• Bricabroc offre la migration gratuite pendant 30 jours</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="space-y-8 mb-16">
            <div className="bg-white rounded-xl shadow-lg p-8 border-l-4 border-primary-600">
              <div className="flex items-start">
                <div className="bg-primary-600 text-white rounded-full w-12 h-12 flex items-center justify-center text-2xl font-bold mr-6 flex-shrink-0">
                  1
                </div>
                <div className="flex-grow">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Import automatique de vos annonces</h3>
                  <p className="text-gray-600 mb-4">
                    Notre outil scanne vos annonces actives sur Ricardo et Anibis et les importe automatiquement avec photos, descriptions et prix.
                  </p>
                  <div className="bg-gray-50 rounded-lg p-4 mb-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Comment ça marche :</h4>
                    <ol className="list-decimal list-inside space-y-2 text-gray-700">
                      <li>Connectez-vous à Bricabroc avec votre email</li>
                      <li>Entrez l'URL de votre profil Ricardo ou Anibis</li>
                      <li>Notre système importe automatiquement toutes vos annonces actives</li>
                      <li>Vérifiez et validez l'import (5-10 minutes)</li>
                    </ol>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <span className="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                      ✓ Photos préservées
                    </span>
                    <span className="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                      ✓ Descriptions complètes
                    </span>
                    <span className="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                      ✓ Prix et catégories
                    </span>
                    <span className="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                      ✓ Import illimité
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8 border-l-4 border-primary-600">
              <div className="flex items-start">
                <div className="bg-primary-600 text-white rounded-full w-12 h-12 flex items-center justify-center text-2xl font-bold mr-6 flex-shrink-0">
                  2
                </div>
                <div className="flex-grow">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Configuration en un clic</h3>
                  <p className="text-gray-600 mb-4">
                    Votre profil est créé automatiquement avec vos informations. Plus besoin de tout ressaisir !
                  </p>
                  <div className="bg-gray-50 rounded-lg p-4 mb-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Paramètres pré-configurés :</h4>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-start">
                        <span className="text-green-600 mr-2">✓</span>
                        <span>Photo de profil et bannière</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-green-600 mr-2">✓</span>
                        <span>Informations de contact et localisation</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-green-600 mr-2">✓</span>
                        <span>Préférences de notification</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-green-600 mr-2">✓</span>
                        <span>Catégories favorites</span>
                      </li>
                    </ul>
                  </div>
                  <button className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors font-semibold">
                    Créer mon profil automatiquement
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8 border-l-4 border-primary-600">
              <div className="flex items-start">
                <div className="bg-primary-600 text-white rounded-full w-12 h-12 flex items-center justify-center text-2xl font-bold mr-6 flex-shrink-0">
                  3
                </div>
                <div className="flex-grow">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Publication et optimisation</h3>
                  <p className="text-gray-600 mb-4">
                    Vos annonces sont automatiquement optimisées pour le référencement local et la visibilité maximale.
                  </p>
                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div className="bg-blue-50 rounded-lg p-4">
                      <h4 className="font-semibold text-blue-900 mb-2">Optimisation SEO</h4>
                      <p className="text-sm text-gray-700">
                        Vos annonces sont optimisées pour apparaître dans les recherches Google locales
                      </p>
                    </div>
                    <div className="bg-purple-50 rounded-lg p-4">
                      <h4 className="font-semibold text-purple-900 mb-2">Boost de visibilité</h4>
                      <p className="text-sm text-gray-700">
                        Première semaine gratuite en haut des résultats de recherche
                      </p>
                    </div>
                  </div>
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <p className="text-green-900 font-semibold">
                      🎉 Bonus migration : +30% de visibilité pendant le premier mois
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-2xl p-8 md:p-12 mb-12">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Prêt à rejoindre Bricabroc ?
              </h2>
              <p className="text-xl mb-6 opacity-90">
                Des milliers d'utilisateurs ont déjà migré. Migration gratuite, support en français, résultats garantis.
              </p>
              <button className="bg-white text-primary-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg">
                Démarrer la migration maintenant
              </button>
              <p className="text-sm mt-4 opacity-75">
                ⏱️ Temps moyen de migration : 8 minutes
              </p>
            </div>
          </div>

          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
              Comparaison des plateformes
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full bg-white rounded-xl shadow-lg overflow-hidden">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-4 text-left font-semibold text-gray-900">Fonctionnalité</th>
                    <th className="px-6 py-4 text-center font-semibold text-red-600">Ricardo</th>
                    <th className="px-6 py-4 text-center font-semibold text-orange-600">Anibis</th>
                    <th className="px-6 py-4 text-center font-semibold text-primary-600">Bricabroc</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr>
                    <td className="px-6 py-4 font-medium">Temps de chargement</td>
                    <td className="px-6 py-4 text-center text-red-600">5-7s</td>
                    <td className="px-6 py-4 text-center text-orange-600">4-6s</td>
                    <td className="px-6 py-4 text-center text-green-600 font-bold">&lt;2s</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 font-medium">Publication gratuite</td>
                    <td className="px-6 py-4 text-center">❌</td>
                    <td className="px-6 py-4 text-center">✅</td>
                    <td className="px-6 py-4 text-center text-green-600 font-bold">✅</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-medium">Anti-spam</td>
                    <td className="px-6 py-4 text-center">⚠️ Faible</td>
                    <td className="px-6 py-4 text-center">❌ Inexistant</td>
                    <td className="px-6 py-4 text-center text-green-600 font-bold">✅ Avancé</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 font-medium">Interface moderne</td>
                    <td className="px-6 py-4 text-center">❌</td>
                    <td className="px-6 py-4 text-center">❌</td>
                    <td className="px-6 py-4 text-center text-green-600 font-bold">✅</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-medium">Focus local</td>
                    <td className="px-6 py-4 text-center">❌</td>
                    <td className="px-6 py-4 text-center">⚠️ Partiel</td>
                    <td className="px-6 py-4 text-center text-green-600 font-bold">✅ Lémanique</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 font-medium">Support en français</td>
                    <td className="px-6 py-4 text-center">⚠️ Lent</td>
                    <td className="px-6 py-4 text-center">⚠️ Lent</td>
                    <td className="px-6 py-4 text-center text-green-600 font-bold">✅ Rapide</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-medium">Application mobile</td>
                    <td className="px-6 py-4 text-center">⚠️ Obsolète</td>
                    <td className="px-6 py-4 text-center">⚠️ Bugs</td>
                    <td className="px-6 py-4 text-center text-green-600 font-bold">✅ Moderne</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Questions fréquentes sur la migration
            </h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-lg text-gray-900 mb-2">
                  Combien de temps prend la migration ?
                </h3>
                <p className="text-gray-600">
                  En moyenne 8 minutes pour un profil avec 10-20 annonces. L'import automatique fait le gros du travail pour vous.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-lg text-gray-900 mb-2">
                  Mes anciennes annonces sont-elles supprimées ?
                </h3>
                <p className="text-gray-600">
                  Non, l'import ne touche pas à vos annonces existantes sur Ricardo ou Anibis. Vous pouvez les laisser actives ou les supprimer manuellement après la migration.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-lg text-gray-900 mb-2">
                  Puis-je migrer seulement certaines annonces ?
                </h3>
                <p className="text-gray-600">
                  Oui, vous pouvez sélectionner les annonces à importer. Par défaut, toutes les annonces actives sont proposées.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-lg text-gray-900 mb-2">
                  La migration est-elle vraiment gratuite ?
                </h3>
                <p className="text-gray-600">
                  Oui, totalement gratuite. Bricabroc ne facture aucun frais pour la publication d'annonces, contrairement à Ricardo.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-lg text-gray-900 mb-2">
                  Que se passe-t-il avec mes messages et historique ?
                </h3>
                <p className="text-gray-600">
                  Les conversations en cours sur Ricardo/Anibis restent sur ces plateformes. Vous démarrez avec un profil propre sur Bricabroc, ce qui évite de transférer d'anciens spams.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-lg text-gray-900 mb-2">
                  Puis-je revenir en arrière ?
                </h3>
                <p className="text-gray-600">
                  Vous pouvez garder vos annonces actives sur les deux plateformes aussi longtemps que vous le souhaitez. Pas d'engagement.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-8 text-center">
            <div className="text-5xl mb-4">🎁</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Offre spéciale migration
            </h2>
            <p className="text-gray-700 mb-4">
              Migrez maintenant et profitez de 30 jours de boost de visibilité gratuit + badge "Nouveau vendeur" pour inspirer confiance
            </p>
            <button className="bg-primary-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary-700 transition-colors shadow-lg">
              Profiter de l'offre
            </button>
            <p className="text-sm text-gray-600 mt-3">
              Offre valable jusqu'au 31 décembre 2024
            </p>
          </div>
        </section>
      </main>

      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-white font-bold text-lg mb-4">Bricabroc</h3>
              <p className="text-sm">
                La plateforme d'annonces moderne pour la région lémanique
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Migration</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">Guide complet</a></li>
                <li><a href="#" className="hover:text-white">Support migration</a></li>
                <li><a href="#" className="hover:text-white">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Ressources</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">Centre d'aide</a></li>
                <li><a href="#" className="hover:text-white">Blog</a></li>
                <li><a href="#" className="hover:text-white">API</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">Support</a></li>
                <li><a href="#" className="hover:text-white">Email</a></li>
                <li><a href="#" className="hover:text-white">Téléphone</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
            <p>&copy; 2024 Bricabroc. Tous droits réservés. Made with ❤️ in Suisse Romande.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
