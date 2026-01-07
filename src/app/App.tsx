import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HomePage } from './components/HomePage';
import { CameraPage } from './components/CameraPage';
import { CommunityPage } from './components/CommunityPage';
import { ProfilePage } from './components/ProfilePage';
import { AIEditorPage } from './components/AIEditorPage';
import { FiltersPage } from './components/filters/FiltersPage';
import { BackgroundRemoverPage } from './components/filters/BackgroundRemoverPage';
import { ObjectRemoverPage } from './components/filters/ObjectRemoverPage';
import { EnhancerPage } from './components/filters/EnhancerPage';
import { SkyReplacerPage } from './components/filters/SkyReplacerPage';
import { FaceEditorPage } from './components/filters/FaceEditorPage';
import { ArtStylePage } from './components/filters/ArtStylePage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/camera" element={<CameraPage />} />
        <Route path="/community" element={<CommunityPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/ai-editor" element={<AIEditorPage />} />
        <Route path="/ai-editor/filters" element={<FiltersPage />} />
        <Route path="/ai-editor/background-remover" element={<BackgroundRemoverPage />} />
        <Route path="/ai-editor/object-remover" element={<ObjectRemoverPage />} />
        <Route path="/ai-editor/enhancer" element={<EnhancerPage />} />
        <Route path="/ai-editor/sky-replacer" element={<SkyReplacerPage />} />
        <Route path="/ai-editor/face-editor" element={<FaceEditorPage />} />
        <Route path="/ai-editor/art-style" element={<ArtStylePage />} />
      </Routes>
    </BrowserRouter>
  );
}
