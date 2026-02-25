import { Tabs } from './Tabs';

export const BasicTabsDemo = () => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6">
        Onglets Basiques
      </h3>

      <Tabs defaultIndex={0}>
        <Tabs.List>
          <Tabs.Tab icon="📊">Dashboard</Tabs.Tab>
          <Tabs.Tab icon="👥">Utilisateurs</Tabs.Tab>
          <Tabs.Tab icon="⚙️">Paramètres</Tabs.Tab>
          <Tabs.Tab disabled>Bientôt</Tabs.Tab>
        </Tabs.List>

        <Tabs.Panels className="mt-6">
          <Tabs.Panel>
            <div className="p-6 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <h4 className="text-lg font-bold text-gray-800 dark:text-white mb-3">
                📊 Tableau de bord
              </h4>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Bienvenue sur votre dashboard ! Voici un aperçu de vos statistiques.
              </p>
              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 bg-white dark:bg-gray-700 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">1,234</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Vues</div>
                </div>
                <div className="p-4 bg-white dark:bg-gray-700 rounded-lg">
                  <div className="text-2xl font-bold text-green-600 dark:text-green-400">567</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Visiteurs</div>
                </div>
                <div className="p-4 bg-white dark:bg-gray-700 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">89%</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Taux</div>
                </div>
              </div>
            </div>
          </Tabs.Panel>

          <Tabs.Panel>
            <div className="p-6 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <h4 className="text-lg font-bold text-gray-800 dark:text-white mb-3">
                👥 Gestion des utilisateurs
              </h4>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Liste de tous vos utilisateurs actifs.
              </p>
              <div className="space-y-2">
                {['Alice Martin', 'Bob Dupont', 'Charlie Bernard'].map((name) => (
                  <div key={name} className="flex items-center gap-3 p-3 bg-white dark:bg-gray-700 rounded-lg">
                    <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-teal-600 rounded-full flex items-center justify-center text-white font-bold">
                      {name.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-gray-800 dark:text-white">{name}</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">En ligne</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Tabs.Panel>

          <Tabs.Panel>
            <div className="p-6 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <h4 className="text-lg font-bold text-gray-800 dark:text-white mb-3">
                ⚙️ Paramètres
              </h4>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Configurez vos préférences.
              </p>
              <div className="space-y-4">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" defaultChecked className="w-4 h-4" />
                  <span className="text-gray-700 dark:text-gray-300">Notifications par email</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4" />
                  <span className="text-gray-700 dark:text-gray-300">Mode sombre</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" defaultChecked className="w-4 h-4" />
                  <span className="text-gray-700 dark:text-gray-300">Mises à jour automatiques</span>
                </label>
              </div>
            </div>
          </Tabs.Panel>

          <Tabs.Panel>
            <div className="p-6 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <p className="text-gray-500 dark:text-gray-400">Cette section arrive bientôt...</p>
            </div>
          </Tabs.Panel>
        </Tabs.Panels>
      </Tabs>
    </div>
  );
};