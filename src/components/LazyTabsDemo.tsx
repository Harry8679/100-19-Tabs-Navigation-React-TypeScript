import { useState } from 'react';
import { Tabs } from './Tabs';

const HeavyContent = ({ title }: { title: string }) => {
  const [loadTime] = useState(() => new Date().toLocaleTimeString());

  return (
    <div className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg">
      <h4 className="text-lg font-bold text-gray-800 dark:text-white mb-3">
        {title}
      </h4>
      <p className="text-gray-700 dark:text-gray-300 mb-2">
        Ce contenu a été chargé à : <strong>{loadTime}</strong>
      </p>
      <p className="text-sm text-gray-600 dark:text-gray-400">
        💡 Grâce au lazy loading, ce composant n'est rendu que lors du premier affichage de l'onglet.
      </p>
    </div>
  );
};

export const LazyTabsDemo = () => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6">
        Lazy Loading
      </h3>

      <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
        <p className="text-sm text-blue-700 dark:text-blue-300">
          💡 <strong>Astuce :</strong> Changez d'onglet et observez l'heure de chargement.
          Chaque onglet ne se charge qu'une seule fois, lors de sa première activation.
        </p>
      </div>

      <Tabs>
        <Tabs.List>
          <Tabs.Tab>Tab 1</Tabs.Tab>
          <Tabs.Tab>Tab 2</Tabs.Tab>
          <Tabs.Tab>Tab 3</Tabs.Tab>
          <Tabs.Tab>Tab 4</Tabs.Tab>
        </Tabs.List>

        <Tabs.Panels className="mt-6">
          <Tabs.Panel lazy>
            <HeavyContent title="Contenu Lourd 1" />
          </Tabs.Panel>
          <Tabs.Panel lazy>
            <HeavyContent title="Contenu Lourd 2" />
          </Tabs.Panel>
          <Tabs.Panel lazy>
            <HeavyContent title="Contenu Lourd 3" />
          </Tabs.Panel>
          <Tabs.Panel lazy>
            <HeavyContent title="Contenu Lourd 4" />
          </Tabs.Panel>
        </Tabs.Panels>
      </Tabs>
    </div>
  );
};