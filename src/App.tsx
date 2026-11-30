import { useEffect, useState } from 'react';
import {
  Announcement,
  College,
  EntranceExam,
  NavPage,
  Scholarship,
  StudentProfile,
} from './types';
import { storageService } from './services/storageService';
import { calculateProfileCompletion } from './utils/formatters';
import { SidebarLayout } from './components/SidebarLayout';
import { HomePage } from './pages/HomePage';
import { ExamsPage } from './pages/ExamsPage';
import { CollegesPage } from './pages/CollegesPage';
import { ScholarshipsPage } from './pages/ScholarshipsPage';
import { EligibilityCheckerPage } from './pages/EligibilityCheckerPage';
import { StudentProfilePage } from './pages/StudentProfilePage';
import { StudentDashboardPage } from './pages/StudentDashboardPage';
import { DocumentChecklistPage } from './pages/DocumentChecklistPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';

export function App() {
  const [activePage, setActivePage] = useState<NavPage>('home');
  const [profile, setProfile] = useState<StudentProfile>(() => storageService.getProfile());
  const [scholarships, setScholarships] = useState<Scholarship[]>(() =>
    storageService.getScholarships()
  );
  const [colleges, setColleges] = useState<College[]>(() => storageService.getColleges());
  const [exams, setExams] = useState<EntranceExam[]>(() => storageService.getExams());
  const [announcements, setAnnouncements] = useState<Announcement[]>(() =>
    storageService.getAnnouncements()
  );

  // Hash-based deep navigation support so browser back/forward works smoothly
  useEffect(() => {
    const validPages: NavPage[] = [
      'home',
      'kcet',
      'comedk',
      'other-routes',
      'colleges',
      'scholarships',
      'eligibility',
      'dashboard',
      'profile',
      'documents',
      'admin',
    ];
    const applyHash = () => {
      const hash = window.location.hash.replace('#', '') as NavPage;
      if (validPages.includes(hash)) {
        setActivePage(hash);
      }
    };
    applyHash();
    window.addEventListener('hashchange', applyHash);
    return () => window.removeEventListener('hashchange', applyHash);
  }, []);

  const navigate = (page: NavPage) => {
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.location.hash = page;
    }
  };

  const handleSaveProfile = (next: StudentProfile) => {
    const saved = storageService.saveProfile(next);
    setProfile(saved);
  };

  const handleResetProfile = () => {
    const fresh = storageService.resetProfile();
    setProfile(fresh);
  };

  const handleToggleSaveScholarship = (id: string) => {
    const exists = profile.savedScholarshipIds.includes(id);
    const updatedIds = exists
      ? profile.savedScholarshipIds.filter((s) => s !== id)
      : [...profile.savedScholarshipIds, id];
    handleSaveProfile({ ...profile, savedScholarshipIds: updatedIds });
  };

  const handleToggleSaveCollege = (id: string) => {
    const exists = profile.savedCollegeIds.includes(id);
    const updatedIds = exists
      ? profile.savedCollegeIds.filter((c) => c !== id)
      : [...profile.savedCollegeIds, id];
    handleSaveProfile({ ...profile, savedCollegeIds: updatedIds });
  };

  const handleToggleDocument = (docId: string) => {
    const exists = profile.completedDocumentIds.includes(docId);
    const updatedIds = exists
      ? profile.completedDocumentIds.filter((d) => d !== docId)
      : [...profile.completedDocumentIds, docId];
    handleSaveProfile({ ...profile, completedDocumentIds: updatedIds });
  };

  const handleUpdateScholarships = (items: Scholarship[]) => {
    setScholarships(items);
    storageService.saveScholarships(items);
  };

  const handleUpdateColleges = (items: College[]) => {
    setColleges(items);
    storageService.saveColleges(items);
  };

  const handleUpdateExams = (items: EntranceExam[]) => {
    setExams(items);
    storageService.saveExams(items);
  };

  const handleUpdateAnnouncements = (items: Announcement[]) => {
    setAnnouncements(items);
    storageService.saveAnnouncements(items);
  };

  const handleResetAllData = () => {
    storageService.resetAllCatalogData();
    setScholarships(storageService.getScholarships());
    setColleges(storageService.getColleges());
    setExams(storageService.getExams());
    setAnnouncements(storageService.getAnnouncements());
  };

  const completion = calculateProfileCompletion(profile);

  return (
    <SidebarLayout
      activePage={activePage}
      onNavigate={navigate}
      studentName={profile.name}
      profilePercent={completion.percent}
    >
      {activePage === 'home' && (
        <HomePage
          announcements={announcements}
          onNavigate={navigate}
          scholarshipCount={scholarships.length}
          collegeCount={colleges.length}
        />
      )}

      {(activePage === 'kcet' || activePage === 'comedk' || activePage === 'other-routes') && (
        <ExamsPage mode={activePage} exams={exams} onNavigate={navigate} />
      )}

      {activePage === 'colleges' && (
        <CollegesPage
          colleges={colleges}
          savedCollegeIds={profile.savedCollegeIds}
          onToggleSaveCollege={handleToggleSaveCollege}
        />
      )}

      {activePage === 'scholarships' && (
        <ScholarshipsPage
          scholarships={scholarships}
          savedScholarshipIds={profile.savedScholarshipIds}
          onToggleSaveScholarship={handleToggleSaveScholarship}
          onNavigate={navigate}
        />
      )}

      {activePage === 'eligibility' && (
        <EligibilityCheckerPage
          profile={profile}
          exams={exams}
          scholarships={scholarships}
          onSaveProfile={handleSaveProfile}
          onNavigate={navigate}
        />
      )}

      {activePage === 'dashboard' && (
        <StudentDashboardPage
          profile={profile}
          exams={exams}
          scholarships={scholarships}
          colleges={colleges}
          announcements={announcements}
          onSaveProfile={handleSaveProfile}
          onNavigate={navigate}
        />
      )}

      {activePage === 'profile' && (
        <StudentProfilePage
          profile={profile}
          onSaveProfile={handleSaveProfile}
          onResetProfile={handleResetProfile}
          onNavigate={navigate}
        />
      )}

      {activePage === 'documents' && (
        <DocumentChecklistPage
          completedDocumentIds={profile.completedDocumentIds}
          onToggleDocument={handleToggleDocument}
        />
      )}

      {activePage === 'admin' && (
        <AdminDashboardPage
          scholarships={scholarships}
          colleges={colleges}
          exams={exams}
          announcements={announcements}
          onUpdateScholarships={handleUpdateScholarships}
          onUpdateColleges={handleUpdateColleges}
          onUpdateExams={handleUpdateExams}
          onUpdateAnnouncements={handleUpdateAnnouncements}
          onResetAllData={handleResetAllData}
        />
      )}
    </SidebarLayout>
  );
}

export default App;
