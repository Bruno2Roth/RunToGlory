import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, StyleSheet } from 'react-native';
import { colors } from './src/theme/colors';

import LandingScreen from './src/screens/LandingScreen';
import TutorialScreen from './src/screens/TutorialScreen';
import HomeScreen from './src/screens/HomeScreen';
import AthleteScreen from './src/screens/AthleteScreen';
import TrainingScreen from './src/screens/TrainingScreen';
import RaceScreen from './src/screens/RaceScreen';
import CalendarScreen from './src/screens/CalendarScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import ClubScreen from './src/screens/ClubScreen';
import StaffScreen from './src/screens/StaffScreen';
import SponsorsScreen from './src/screens/SponsorsScreen';
import RankingScreen from './src/screens/RankingScreen';
import WorldRankingScreen from './src/screens/WorldRankingScreen';

type Screen = 'Landing' | 'Home' | 'Tutorial' | 'Athlete' | 'Training' | 'Race' | 'Calendar' | 'Profile' | 'Club' | 'Staff' | 'Sponsors' | 'Ranking' | 'WorldRanking';

export default function App() {
  const [screen, setScreen] = useState<Screen>('Landing');
  const navigate = (s: string) => setScreen(s as Screen);

  const render = () => {
    switch (screen) {
      case 'Landing': return <LandingScreen onEnter={() => setScreen('Home')} />;
      case 'Home': return <HomeScreen onNavigate={navigate} />;
      case 'Tutorial': return <TutorialScreen onNavigate={navigate} />;
      case 'Athlete': return <AthleteScreen onNavigate={navigate} />;
      case 'Training': return <TrainingScreen onNavigate={navigate} />;
      case 'Race': return <RaceScreen onNavigate={navigate} />;
      case 'Calendar': return <CalendarScreen onNavigate={navigate} />;
      case 'Profile': return <ProfileScreen onNavigate={navigate} />;
      case 'Club': return <ClubScreen onNavigate={navigate} />;
      case 'Staff': return <StaffScreen onNavigate={navigate} />;
      case 'Sponsors': return <SponsorsScreen onNavigate={navigate} />;
      case 'Ranking': return <RankingScreen onNavigate={navigate} />;
      case 'WorldRanking': return <WorldRankingScreen onNavigate={navigate} />;
      default: return <HomeScreen onNavigate={navigate} />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      {render()}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
});
