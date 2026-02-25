import { Tabs } from './Tabs';

export const VerticalTabsDemo = () => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6">
        Onglets Verticaux
      </h3>

      <Tabs orientation="vertical" variant="pills">
        <Tabs.List>
          <Tabs.Tab icon="🏠">Profil</Tabs.Tab>
          <Tabs.Tab icon="🔔" badge={5}>Notifications</Tabs.Tab>
          <Tabs.Tab icon="💳">Paiement</Tabs.Tab>
          <Tabs.Tab icon="🔒">Sécurité</Tabs.Tab>
        </Tabs.List>

        <Tabs.Panels className="flex-1">
          <Tabs.Panel>
            <div className="p-6 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <h4 className="text-lg font-bold text-gray-800 dark:text-white mb-3">
                Profil
              </h4>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Nom
                  </label>
                  <input
                    type="text"
                    defaultValue="John Doe"
                    className="w-full px-4 py-2 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-800 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    defaultValue="john@example.com"
                    className="w-full px-4 py-2 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-800 dark:text-white"
                  />
                </div>
              </div>
            </div>
          </Tabs.Panel>

          <Tabs.Panel>
            <div className="p-6 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <h4 className="text-lg font-bold text-gray-800 dark:text-white mb-3">
                Notifications (5)
              </h4>
              <div className="space-y-2">
                {['Nouveau message', 'Mise à jour disponible', 'Commentaire reçu', 'Nouvelle connexion', 'Tâche terminée'].map((notif, i) => (
                  <div key={i} className="p-3 bg-white dark:bg-gray-700 rounded-lg flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-gray-700 dark:text-gray-300">{notif}</span>
                  </div>
                ))}
              </div>
            </div>
          </Tabs.Panel>

          <Tabs.Panel>
            <div className="p-6 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <h4 className="text-lg font-bold text-gray-800 dark:text-white mb-3">
                Méthodes de paiement
              </h4>
              <div className="space-y-3">
                <div className="p-4 bg-white dark:bg-gray-700 rounded-lg flex items-center gap-3">
                  <div className="text-2xl">💳</div>
                  <div className="flex-1">
                    <div className="font-semibold text-gray-800 dark:text-white">Visa •••• 4242</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">Expire 12/25</div>
                  </div>
                </div>
              </div>
            </div>
          </Tabs.Panel>

          <Tabs.Panel>
            <div className="p-6 bg-red-50 dark:bg-red-900/20 rounded-lg">
              <h4 className="text-lg font-bold text-gray-800 dark:text-white mb-3">
                Sécurité
              </h4>
              <div className="space-y-4">
                <button className="w-full px-4 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold transition-colors">
                  Changer le mot de passe
                </button>
                <button className="w-full px-4 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold transition-colors">
                  Activer l'authentification 2FA
                </button>
              </div>
            </div>
          </Tabs.Panel>
        </Tabs.Panels>
      </Tabs>
    </div>
  );
};