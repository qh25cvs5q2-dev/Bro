import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Bricabroc - Simple, Modern, Local | Alternative Ricardo & Anibis',
  description: 'Contrairement à Ricardo et Anibis, Bricabroc offre une expérience simple et rapide. Chargement en moins de 2 secondes, zéro spam, focus local lémanique.',
  keywords: [
    'meilleur site annonces lémanique',
    'alternative anibis ricardo',
    'plateforme annonces suisse',
    'petites annonces suisse romande',
  ],
};

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50">
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-primary-600">Bricabroc</h1>
              <span className="ml-3 text-sm text-gray-500 hidden sm:inline">Simple. Modern. Local.</span>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/switcher" className="text-primary-600 hover:text-primary-700 font-medium">
                Migrer depuis Ricardo/Anibis
              </Link>
              <button className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors">
                Publier une annonce
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main>
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="text-center">
            <div className="inline-block mb-4 px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold">
              🚀 Alternative moderne à Ricardo & Anibis
            </div>
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 text-balance">
              Simple, Modern, Local<br />
              <span className="text-primary-600">Contrairement au chaos Ricardo+Anibis</span>
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Assez des interfaces confuses, du spam et de la lenteur ? 
              Bricabroc est la plateforme d'annonces moderne pensée pour la région lémanique.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-primary-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary-700 transition-colors shadow-lg">
                Commencer gratuitement
              </button>
              <Link href="/switcher" className="bg-white text-primary-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-50 transition-colors shadow-lg border-2 border-primary-600">
                Migrer de Ricardo/Anibis →
              </Link>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
              <div className="text-3xl mb-3">⚡</div>
              <h3 className="text-xl font-bold mb-2">Ultra-rapide</h3>
              <p className="text-gray-600 mb-2">Chargement en &lt;2 secondes</p>
              <p className="text-sm text-red-600 line-through">Ricardo/Anibis: 5-7 secondes</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
              <div className="text-3xl mb-3">🛡️</div>
              <h3 className="text-xl font-bold mb-2">Zéro spam</h3>
              <p className="text-gray-600 mb-2">Modération automatique intelligente</p>
              <p className="text-sm text-gray-500">Garantie anti-spam</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
              <div className="text-3xl mb-3">📍</div>
              <h3 className="text-xl font-bold mb-2">Focus local</h3>
              <p className="text-gray-600 mb-2">Région lémanique uniquement</p>
              <p className="text-sm text-gray-500">Genève, Lausanne, Vaud</p>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Ce qui échoue chez Ricardo & Anibis
              </h2>
              <p className="text-xl text-gray-600">
                Pourquoi des milliers d'utilisateurs migrent vers Bricabroc
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              <div className="bg-red-50 p-6 rounded-xl border-2 border-red-200">
                <div className="flex items-start">
                  <div className="text-2xl mr-4">❌</div>
                  <div>
                    <h3 className="text-lg font-bold text-red-900 mb-2">UX confuse</h3>
                    <p className="text-gray-700">
                      Interface surchargée, navigation complexe, deux systèmes incompatibles qui créent de la confusion
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 p-6 rounded-xl border-2 border-green-200">
                <div className="flex items-start">
                  <div className="text-2xl mr-4">✅</div>
                  <div>
                    <h3 className="text-lg font-bold text-green-900 mb-2">Interface intuitive</h3>
                    <p className="text-gray-700">
                      Design moderne et épuré, navigation claire, une seule plateforme cohérente
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-red-50 p-6 rounded-xl border-2 border-red-200">
                <div className="flex items-start">
                  <div className="text-2xl mr-4">❌</div>
                  <div>
                    <h3 className="text-lg font-bold text-red-900 mb-2">Spam massif</h3>
                    <p className="text-gray-700">
                      Annonces frauduleuses, arnaques, faux profils qui polluent la plateforme
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 p-6 rounded-xl border-2 border-green-200">
                <div className="flex items-start">
                  <div className="text-2xl mr-4">✅</div>
                  <div>
                    <h3 className="text-lg font-bold text-green-900 mb-2">Modération intelligente</h3>
                    <p className="text-gray-700">
                      Vérification des profils, détection automatique des arnaques, communauté saine
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-red-50 p-6 rounded-xl border-2 border-red-200">
                <div className="flex items-start">
                  <div className="text-2xl mr-4">❌</div>
                  <div>
                    <h3 className="text-lg font-bold text-red-900 mb-2">Performance désastreuse</h3>
                    <p className="text-gray-700">
                      Temps de chargement de 5-7 secondes, site qui lag, expérience frustrante
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 p-6 rounded-xl border-2 border-green-200">
                <div className="flex items-start">
                  <div className="text-2xl mr-4">✅</div>
                  <div>
                    <h3 className="text-lg font-bold text-green-900 mb-2">Vitesse éclair</h3>
                    <p className="text-gray-700">
                      Chargement instantané, recherche en temps réel, technologie moderne
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-red-50 p-6 rounded-xl border-2 border-red-200">
                <div className="flex items-start">
                  <div className="text-2xl mr-4">❌</div>
                  <div>
                    <h3 className="text-lg font-bold text-red-900 mb-2">Portée nationale diluée</h3>
                    <p className="text-gray-700">
                      Annonces de toute la Suisse, vendeurs lointains, pas de focus local
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 p-6 rounded-xl border-2 border-green-200">
                <div className="flex items-start">
                  <div className="text-2xl mr-4">✅</div>
                  <div>
                    <h3 className="text-lg font-bold text-green-900 mb-2">Focus lémanique</h3>
                    <p className="text-gray-700">
                      Vendeurs près de chez vous, transactions rapides, communauté locale forte
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-gradient-to-b from-primary-50 to-white py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Garanties Bricabroc
              </h2>
              <p className="text-xl text-gray-600">
                Notre engagement envers vous
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-md text-center">
                <div className="text-4xl mb-3">🚀</div>
                <h3 className="font-bold text-lg mb-2">Performance</h3>
                <p className="text-gray-600 text-sm">Chargement garanti en moins de 2 secondes</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md text-center">
                <div className="text-4xl mb-3">🛡️</div>
                <h3 className="font-bold text-lg mb-2">Sécurité</h3>
                <p className="text-gray-600 text-sm">Zéro tolérance pour le spam et les arnaques</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md text-center">
                <div className="text-4xl mb-3">💯</div>
                <h3 className="font-bold text-lg mb-2">Gratuit</h3>
                <p className="text-gray-600 text-sm">Publication illimitée sans frais cachés</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md text-center">
                <div className="text-4xl mb-3">🤝</div>
                <h3 className="font-bold text-lg mb-2">Support</h3>
                <p className="text-gray-600 text-sm">Équipe locale réactive en français</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-primary-600 text-white py-16 md:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold mb-6">
              Vous utilisez Ricardo ou Anibis ?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Migrez vos annonces en quelques clics. Import automatique, configuration simplifiée, zéro perte de données.
            </p>
            <Link 
              href="/switcher"
              className="inline-block bg-white text-primary-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg"
            >
              Découvrir le guide de migration →
            </Link>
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
              <h4 className="text-white font-semibold mb-4">Plateforme</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">Comment ça marche</a></li>
                <li><a href="#" className="hover:text-white">Publier une annonce</a></li>
                <li><Link href="/switcher" className="hover:text-white">Migrer depuis Ricardo/Anibis</Link></li>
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
              <h4 className="text-white font-semibold mb-4">Entreprise</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">À propos</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
                <li><a href="#" className="hover:text-white">Conditions</a></li>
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
