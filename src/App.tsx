import { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ModularSystemsSection } from './components/ModularSystemsSection';
import { ProcessSection } from './components/ProcessSection';
import { RecentWorkSection } from './components/RecentWorkSection';
import { CatalogueSection } from './components/CatalogueSection';
import { MobileBottomBar } from './components/MobileBottomBar';
import { Footer } from './components/Footer';
import {
  BookVisitModal,
  WhatsAppModal,
  ProjectLightboxModal,
  DossierModal,
  StudioFeedModal,
  CollectionGalleryModal,
} from './components/Modals';
import {
  MODULAR_SYSTEMS,
  type CategoryId,
  type CategoryLabel,
  type RecentProject,
} from './data/atelierData';

export default function App() {
  const [activeCategoryId, setActiveCategoryId] = useState<CategoryId>('kitchens');
  const [selectedCatalogueCategory, setSelectedCatalogueCategory] =
    useState<CategoryLabel>('Kitchens');

  const [isBookVisitOpen, setIsBookVisitOpen] = useState(false);
  const [isWhatsAppOpen, setIsWhatsAppOpen] = useState(false);
  const [isDossierOpen, setIsDossierOpen] = useState(false);
  const [isStudioFeedOpen, setIsStudioFeedOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<RecentProject | null>(null);

  const [galleryState, setGalleryState] = useState<{
    isOpen: boolean;
    categoryId: CategoryId;
    photoIndex: number;
  }>({
    isOpen: false,
    categoryId: 'kitchens',
    photoIndex: 0,
  });

  function handleSelectCategory(id: CategoryId) {
    setActiveCategoryId(id);
    const match = MODULAR_SYSTEMS.find((s) => s.id === id);
    if (match) {
      setSelectedCatalogueCategory(match.label);
    }
  }

  function handleEnquireSystem(categoryLabel: CategoryLabel) {
    setSelectedCatalogueCategory(categoryLabel);
    setIsWhatsAppOpen(true);
  }

  function handleRequestSimilarFromLightbox(categoryLabel: CategoryLabel) {
    setSelectedCatalogueCategory(categoryLabel);
    const match = MODULAR_SYSTEMS.find((s) => s.label === categoryLabel);
    if (match) {
      setActiveCategoryId(match.id);
    }
    const el = document.getElementById('catalogue');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function handleOpenCollectionGallery(categoryId: CategoryId, initialPhotoIndex = 0) {
    setGalleryState({
      isOpen: true,
      categoryId,
      photoIndex: initialPhotoIndex,
    });
  }

  return (
    <div className="min-h-screen w-full bg-matte-obsidian text-on-surface relative">
      <Header onBookVisit={() => setIsBookVisitOpen(true)} />

      <main>
        <HeroSection onOpenWhatsApp={() => setIsWhatsAppOpen(true)} />

        <ModularSystemsSection
          activeCategory={activeCategoryId}
          onSelectCategory={handleSelectCategory}
          onEnquireSystem={handleEnquireSystem}
          onOpenDossier={(cat) => {
            setSelectedCatalogueCategory(cat);
            setIsDossierOpen(true);
          }}
          onOpenCollectionGallery={handleOpenCollectionGallery}
        />

        <ProcessSection />

        <RecentWorkSection
          onSelectProject={(project) => setActiveProject(project)}
          onOpenInstagramFeed={() => setIsStudioFeedOpen(true)}
        />

        <CatalogueSection
          selectedCategory={selectedCatalogueCategory}
          onCategoryChange={setSelectedCatalogueCategory}
          onOpenDossier={(cat) => {
            setSelectedCatalogueCategory(cat);
            setIsDossierOpen(true);
          }}
          onBookVisit={() => setIsBookVisitOpen(true)}
        />
      </main>

      <Footer />

      <MobileBottomBar onOpenWhatsApp={() => setIsWhatsAppOpen(true)} />

      {/* Interactive Modals */}
      <BookVisitModal
        isOpen={isBookVisitOpen}
        onClose={() => setIsBookVisitOpen(false)}
      />

      <WhatsAppModal
        isOpen={isWhatsAppOpen}
        initialCategory={selectedCatalogueCategory}
        onClose={() => setIsWhatsAppOpen(false)}
      />

      <ProjectLightboxModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onRequestSimilar={handleRequestSimilarFromLightbox}
      />

      <DossierModal
        isOpen={isDossierOpen}
        initialCategory={selectedCatalogueCategory}
        onClose={() => setIsDossierOpen(false)}
        onEnquireWhatsApp={(cat) => {
          setSelectedCatalogueCategory(cat);
          setIsWhatsAppOpen(true);
        }}
      />

      <StudioFeedModal
        isOpen={isStudioFeedOpen}
        onClose={() => setIsStudioFeedOpen(false)}
        onSelectProject={(project) => setActiveProject(project)}
      />

      <CollectionGalleryModal
        isOpen={galleryState.isOpen}
        initialCategoryId={galleryState.categoryId}
        initialPhotoIndex={galleryState.photoIndex}
        onClose={() =>
          setGalleryState((prev) => ({
            ...prev,
            isOpen: false,
          }))
        }
        onEnquireCategory={(cat) => {
          setSelectedCatalogueCategory(cat);
          setIsWhatsAppOpen(true);
        }}
      />
    </div>
  );
}
