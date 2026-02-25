import { Tabs } from './Tabs';
import { useURLSync } from '../hooks/useURLSync';

export const URLTabsDemo = () => {
  const { activeTab, setActiveTab } = useURLSync({ param: 'section', defaultTab: '0' });

  const handleTabChange = (index: number) => {
    setActiveTab(index.toString());
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6">
        Onglets Synchronisés avec l'URL
      </h3>

      <div className="mb-4 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
        <p className="text-sm text-yellow-700 dark:text-yellow-300">
          💡 <strong>Astuce :</strong> L'onglet actif est synchronisé avec l'URL (paramètre <code>?section=</code>).
          Essayez de partager l'URL ou d'utiliser le bouton précédent/suivant du navigateur !
        </p>
      </div>

      <Tabs index={parseInt(activeTab)} onChange={handleTabChange} variant="pills">
        <Tabs.List>
          <Tabs.Tab>Accueil</Tabs.Tab>
          <Tabs.Tab>Produits</Tabs.Tab>
          <Tabs.Tab>À propos</Tabs.Tab>
          <Tabs.Tab>Contact</Tabs.Tab>
        </Tabs.List>

        <Tabs.Panels className="mt-6">
          <Tabs.Panel>
            <div className="p-6 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg">
              <h4 className="text-2xl font-bold text-gray-800 dark:text-white mb-3">
                🏠 Accueil
              </h4>
              <p className="text-gray-700 dark:text-gray-300">
                Bienvenue sur notre site ! URL actuelle : <code className="px-2 py-1 bg-white dark:bg-gray-700 rounded">?section=0</code>
              </p>
            </div>
          </Tabs.Panel>

          <Tabs.Panel>
            <div className="p-6 bg-gradient-to-br from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20 rounded-lg">
              <h4 className="text-2xl font-bold text-gray-800 dark:text-white mb-3">
                📦 Produits
              </h4>
              <p className="text-gray-700 dark:text-gray-300">
                Découvrez nos produits. URL actuelle : <code className="px-2 py-1 bg-white dark:bg-gray-700 rounded">?section=1</code>
              </p>
            </div>
          </Tabs.Panel>

          <Tabs.Panel>
            <div className="p-6 bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-lg">
              <h4 className="text-2xl font-bold text-gray-800 dark:text-white mb-3">
                ℹ️ À propos
              </h4>
              <p className="text-gray-700 dark:text-gray-300">
                En savoir plus sur nous. URL actuelle : <code className="px-2 py-1 bg-white dark:bg-gray-700 rounded">?section=2</code>
              </p>
            </div>
          </Tabs.Panel>

          <Tabs.Panel>
            <div className="p-6 bg-gradient-to-br from-pink-50 to-purple-50 dark:from-pink-900/20 dark:to-purple-900/20 rounded-lg">
              <h4 className="text-2xl font-bold text-gray-800 dark:text-white mb-3">
                📧 Contact
              </h4>
              <p className="text-gray-700 dark:text-gray-300">
                Contactez-nous. URL actuelle : <code className="px-2 py-1 bg-white dark:bg-gray-700 rounded">?section=3</code>
              </p>
            </div>
          </Tabs.Panel>
        </Tabs.Panels>
      </Tabs>
    </div>
  );
};