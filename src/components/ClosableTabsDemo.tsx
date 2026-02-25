import { useState } from 'react';
import { Tabs } from './Tabs';

interface TabItem {
  id: string;
  title: string;
  content: string;
}

export const ClosableTabsDemo = () => {
  const [tabs, setTabs] = useState<TabItem[]>([
    { id: '1', title: 'Document 1', content: 'Contenu du document 1...' },
    { id: '2', title: 'Document 2', content: 'Contenu du document 2...' },
    { id: '3', title: 'Document 3', content: 'Contenu du document 3...' },
  ]);

  const [activeIndex, setActiveIndex] = useState(0);

  const handleClose = (index: number) => {
    const newTabs = tabs.filter((_, i) => i !== index);
    setTabs(newTabs);

    if (activeIndex >= newTabs.length) {
      setActiveIndex(Math.max(0, newTabs.length - 1));
    }
  };

  const handleAddTab = () => {
    const newId = (Math.max(...tabs.map(t => parseInt(t.id)), 0) + 1).toString();
    const newTab = {
      id: newId,
      title: `Document ${newId}`,
      content: `Contenu du document ${newId}...`,
    };
    setTabs([...tabs, newTab]);
    setActiveIndex(tabs.length);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-800 dark:text-white">
          Onglets Fermables
        </h3>
        <button
          onClick={handleAddTab}
          className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold transition-colors"
        >
          + Nouveau
        </button>
      </div>

      {tabs.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400 mb-4">
            Aucun onglet ouvert
          </p>
          <button
            onClick={handleAddTab}
            className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold transition-colors"
          >
            Créer un onglet
          </button>
        </div>
      ) : (
        <Tabs index={activeIndex} onChange={setActiveIndex} variant="underline">
          <Tabs.List>
            {tabs.map((tab, index) => (
              <Tabs.Tab
                key={tab.id}
                icon="📄"
                closable
                onClose={() => handleClose(index)}
              >
                {tab.title}
              </Tabs.Tab>
            ))}
          </Tabs.List>

          <Tabs.Panels className="mt-6">
            {tabs.map((tab) => (
              <Tabs.Panel key={tab.id}>
                <div className="p-6 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <h4 className="text-lg font-bold text-gray-800 dark:text-white mb-3">
                    {tab.title}
                  </h4>
                  <p className="text-gray-700 dark:text-gray-300">{tab.content}</p>
                </div>
              </Tabs.Panel>
            ))}
          </Tabs.Panels>
        </Tabs>
      )}
    </div>
  );
};