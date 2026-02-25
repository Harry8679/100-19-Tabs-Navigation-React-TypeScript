import { BasicTabsDemo } from './BasicTabsDemo';
import { URLTabsDemo } from './URLTabsDemo';
import { ClosableTabsDemo } from './ClosableTabsDemo';
import { VerticalTabsDemo } from './VerticalTabsDemo';
import { LazyTabsDemo } from './LazyTabsDemo';

export const TabsDemo = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 dark:text-white mb-4">
            📑 Tabs Navigation
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg mb-2">
            Projet 19/100 • State Management Patterns
          </p>
          <p className="text-gray-500 dark:text-gray-500 text-sm">
            Patterns avancés de gestion d'état pour les onglets
          </p>
        </div>

        {/* Demos */}
        <div className="space-y-8">
          {/* Basic Tabs */}
          <BasicTabsDemo />

          {/* URL Sync */}
          <URLTabsDemo />

          {/* Grid Layout */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Closable Tabs */}
            <ClosableTabsDemo />

            {/* Lazy Loading */}
            <LazyTabsDemo />
          </div>

          {/* Vertical Tabs */}
          <VerticalTabsDemo />

          {/* Features */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
              ✨ Fonctionnalités
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">Compound Components</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Tabs.List, Tabs.Tab, Tabs.Panels, Tabs.Panel
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">Controlled/Uncontrolled</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Gestion d'état flexible
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">URL Sync</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Synchronisation avec l'URL
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">Keyboard Navigation</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Flèches ← → pour naviguer
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">Lazy Loading</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Chargement paresseux du contenu
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">Closable Tabs</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Onglets fermables dynamiques
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">Vertical/Horizontal</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Orientation personnalisable
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">Multiple Variants</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Default, Pills, Underline
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">Icons & Badges</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Support des icônes et badges
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Code Examples */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
              💻 Exemples d'utilisation
            </h2>

            <div className="space-y-6">
              {/* Basic Usage */}
              <div>
                <h3 className="font-bold text-gray-800 dark:text-white mb-3">Utilisation basique :</h3>
                <pre className="p-4 bg-gray-900 text-gray-100 rounded-lg overflow-x-auto text-sm">
{`<Tabs defaultIndex={0}>
  <Tabs.List>
    <Tabs.Tab>Tab 1</Tabs.Tab>
    <Tabs.Tab>Tab 2</Tabs.Tab>
  </Tabs.List>
  <Tabs.Panels>
    <Tabs.Panel>Content 1</Tabs.Panel>
    <Tabs.Panel>Content 2</Tabs.Panel>
  </Tabs.Panels>
</Tabs>`}
                </pre>
              </div>

              {/* Controlled */}
              <div>
                <h3 className="font-bold text-gray-800 dark:text-white mb-3">Onglets contrôlés :</h3>
                <pre className="p-4 bg-gray-900 text-gray-100 rounded-lg overflow-x-auto text-sm">
{`const [index, setIndex] = useState(0);

<Tabs index={index} onChange={setIndex}>
  {/* ... */}
</Tabs>`}
                </pre>
              </div>

              {/* With Icons */}
              <div>
                <h3 className="font-bold text-gray-800 dark:text-white mb-3">Avec icônes et badges :</h3>
                <pre className="p-4 bg-gray-900 text-gray-100 rounded-lg overflow-x-auto text-sm">
{`<Tabs.Tab icon="🏠" badge={5}>
  Home
</Tabs.Tab>`}
                </pre>
              </div>

              {/* Closable */}
              <div>
                <h3 className="font-bold text-gray-800 dark:text-white mb-3">Onglets fermables :</h3>
                <pre className="p-4 bg-gray-900 text-gray-100 rounded-lg overflow-x-auto text-sm">
{`<Tabs.Tab closable onClose={() => handleClose(index)}>
  Document
</Tabs.Tab>`}
                </pre>
              </div>

              {/* Lazy */}
              <div>
                <h3 className="font-bold text-gray-800 dark:text-white mb-3">Lazy loading :</h3>
                <pre className="p-4 bg-gray-900 text-gray-100 rounded-lg overflow-x-auto text-sm">
{`<Tabs.Panel lazy>
  <HeavyComponent />
</Tabs.Panel>`}
                </pre>
              </div>

              {/* Vertical */}
              <div>
                <h3 className="font-bold text-gray-800 dark:text-white mb-3">Onglets verticaux :</h3>
                <pre className="p-4 bg-gray-900 text-gray-100 rounded-lg overflow-x-auto text-sm">
{`<Tabs orientation="vertical" variant="pills">
  {/* ... */}
</Tabs>`}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};