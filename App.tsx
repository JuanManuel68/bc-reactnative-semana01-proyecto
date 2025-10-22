import { SafeAreaView, ScrollView, View, Text, Image, StyleSheet, TouchableOpacity, Modal } from 'react-native';
import { useRef, useState } from 'react';
import { SkillCard } from './components/SkillCard';
import { ProjectCard } from './components/ProjectCard';

// Interfaces TypeScript
interface ContactInfo {
  icon: string;
  label: string;
  value: string;
}

interface Skill {
  id: string;
  emoji: string;
  name: string;
  level?: string;
}

interface Project {
  id: string;
  emoji: string;
  title: string;
  description: string;
  tags: string[];
}

// Datos personales
const personalInfo = {
  name: 'Juan Manuel Culma',
  title: 'Desarrollador React Native',
  avatar: 'https://i.pravatar.cc/150?img=33',
  bio: 'Soy un desarrollador apasionado por crear aplicaciones móviles increíbles. Me encanta aprender nuevas tecnologías y resolver problemas complejos. Tengo experiencia en React Native, TypeScript y diseño de UI/UX.',
};

const contacts: ContactInfo[] = [
  { icon: '📧', label: 'Email', value: 'juanmanuel.culma@gmail.com' },
  { icon: '📍', label: 'Ubicación', value: 'Tu Ciudad, País' },
  { icon: '🔗', label: 'GitHub', value: 'github.com/juanmanuel68' },
];

const skills: Skill[] = [
  { id: '1', emoji: '⚛️', name: 'React Native' },
  { id: '2', emoji: '📘', name: 'TypeScript' },
  { id: '3', emoji: '🎨', name: 'TailwindCSS' },
  { id: '4', emoji: '📱', name: 'Expo' },
  { id: '5', emoji: '🔥', name: 'JavaScript' },
  { id: '6', emoji: '🎯', name: 'Git & GitHub' },
];

const projects: Project[] = [
  {
    id: '1',
    emoji: '👤',
    title: 'App de Perfil Personal',
    description: 'Aplicación para mostrar información personal con diseño moderno y componentes reutilizables.',
    tags: ['React Native', 'TypeScript'],
  },
  {
    id: '2',
    emoji: '📋',
    title: 'Lista de Contactos',
    description: 'App para gestionar contactos con búsqueda en tiempo real y almacenamiento local.',
    tags: ['React Native', 'FlatList'],
  },
  {
    id: '3',
    emoji: '🎯',
    title: 'TODO List',
    description: 'Gestor de tareas con funcionalidad CRUD completa y estado local.',
    tags: ['React Native', 'useState'],
  },
];

export default function App() {
  const scrollViewRef = useRef<ScrollView>(null);
  const skillsPosition = useRef(0);
  const projectsPosition = useRef(0);
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSkills = () => {
    scrollViewRef.current?.scrollTo({
      y: skillsPosition.current,
      animated: true,
    });
    setMenuOpen(false);
  };

  const scrollToProjects = () => {
    scrollViewRef.current?.scrollTo({
      y: projectsPosition.current,
      animated: true,
    });
    setMenuOpen(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* BOTÓN HAMBURGUESA FLOTANTE */}
      <TouchableOpacity 
        style={styles.hamburgerButton}
        onPress={() => setMenuOpen(true)}
      >
        <View style={styles.hamburgerLine} />
        <View style={styles.hamburgerLine} />
        <View style={styles.hamburgerLine} />
      </TouchableOpacity>

      {/* MENÚ DESPLEGABLE */}
      <Modal
        visible={menuOpen}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setMenuOpen(false)}
      >
        <TouchableOpacity 
          style={styles.menuOverlay}
          activeOpacity={1}
          onPress={() => setMenuOpen(false)}
        >
          <View style={styles.menuContainer}>
            <Text style={styles.menuTitle}>Menú</Text>
            <TouchableOpacity style={styles.menuItem} onPress={scrollToSkills}>
              <Text style={styles.menuItemText}>💪 Habilidades</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.menuItem} onPress={scrollToProjects}>
              <Text style={styles.menuItemText}>🚀 Proyectos</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      <ScrollView ref={scrollViewRef} showsVerticalScrollIndicator={false}>
        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.headerText}>JUAN MANUEL CULMA</Text>
        </View>

        {/* AVATAR */}
        <View style={styles.avatarContainer}>
          <Image
            source={{ uri: personalInfo.avatar }}
            style={styles.avatar}
          />
        </View>

        {/* NOMBRE Y TÍTULO */}
        <View style={styles.nameContainer}>
          <Text style={styles.name}>
            {personalInfo.name}
          </Text>
          <Text style={styles.title}>
            {personalInfo.title}
          </Text>
        </View>

        {/* CONTACTO */}
        <View style={styles.card}>
          {contacts.map((contact, index) => (
            <View
              key={index}
              style={[
                styles.contactRow,
                index < contacts.length - 1 && styles.contactRowMargin
              ]}
            >
              <Text style={styles.contactIcon}>{contact.icon}</Text>
              <View style={styles.contactInfo}>
                <Text style={styles.contactLabel}>{contact.label}</Text>
                <Text style={styles.contactValue}>
                  {contact.value}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* SOBRE MÍ */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Sobre Mí</Text>
          <Text style={styles.bioText}>
            {personalInfo.bio}
          </Text>
        </View>

        {/* SEPARADOR */}
        <View style={styles.separator} />

        {/* MIS HABILIDADES */}
        <View 
          style={styles.section}
          onLayout={(event) => {
            skillsPosition.current = event.nativeEvent.layout.y;
          }}
        >
          <Text style={styles.sectionHeader}>
            💪 Mis Habilidades
          </Text>
          {skills.map((skill) => (
            <SkillCard key={skill.id} emoji={skill.emoji} name={skill.name} />
          ))}
        </View>

        {/* SEPARADOR */}
        <View style={styles.separator} />

        {/* MIS PROYECTOS */}
        <View 
          style={styles.section}
          onLayout={(event) => {
            projectsPosition.current = event.nativeEvent.layout.y;
          }}
        >
          <Text style={styles.sectionHeader}>
            🚀 Mis Proyectos
          </Text>
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              emoji={project.emoji}
              title={project.title}
              description={project.description}
              tags={project.tags}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f9f4',
  },
  hamburgerButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(5, 150, 105, 0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  hamburgerLine: {
    width: 24,
    height: 3,
    backgroundColor: 'white',
    marginVertical: 3,
    borderRadius: 2,
  },
  menuOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuContainer: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 24,
    width: '80%',
    maxWidth: 300,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
  },
  menuTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#047857',
    marginBottom: 20,
    textAlign: 'center',
  },
  menuItem: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    backgroundColor: '#d1fae5',
    borderRadius: 12,
    marginBottom: 12,
  },
  menuItemText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#059669',
    textAlign: 'center',
  },
  header: {
    backgroundColor: '#10b981',
    height: 180,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  headerText: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: '700',
    letterSpacing: 1,
  },
  avatarContainer: {
    alignItems: 'center',
    marginTop: -70,
    marginBottom: 20,
  },
  avatar: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 5,
    borderColor: 'white',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 6,
  },
  nameContainer: {
    alignItems: 'center',
    paddingHorizontal: 20,
    backgroundColor: '#ffffff',
    marginHorizontal: 16,
    borderRadius: 12,
    paddingVertical: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  name: {
    fontSize: 26,
    fontWeight: '700',
    color: '#047857',
  },
  title: {
    fontSize: 16,
    color: '#059669',
    marginTop: 4,
    fontWeight: '500',
  },
  card: {
    marginHorizontal: 16,
    marginTop: 12,
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  contactRowMargin: {
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f2f5',
  },
  contactIcon: {
    fontSize: 22,
    marginRight: 14,
  },
  contactInfo: {
    flex: 1,
  },
  contactLabel: {
    fontSize: 13,
    color: '#65676b',
    fontWeight: '500',
  },
  contactValue: {
    fontSize: 15,
    color: '#1c1e21',
    fontWeight: '400',
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#047857',
    marginBottom: 12,
  },
  bioText: {
    fontSize: 15,
    color: '#65676b',
    lineHeight: 22,
  },
  separator: {
    height: 12,
    backgroundColor: 'transparent',
    marginVertical: 8,
  },
  section: {
    marginHorizontal: 16,
    marginBottom: 12,
  },
  sectionHeader: {
    fontSize: 20,
    fontWeight: '700',
    color: '#047857',
    marginBottom: 12,
    paddingHorizontal: 4,
  },
});
