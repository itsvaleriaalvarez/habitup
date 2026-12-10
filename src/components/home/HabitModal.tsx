
import { useEffect, useState } from 'react';
import {
  Alert,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Habit } from '../../storage/habits';

type Props = {
  visible: boolean;
  habit: Habit | null;
  onClose: () => void;
  onSave: (title: string, subtitle: string) => void;
};

const BLUE = '#0047D5';
const ORANGE = '#F18701';

export default function HabitModal({
  visible,
  habit,
  onClose,
  onSave,
}: Props) {
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');

  useEffect(() => {
    setTitle(habit?.title ?? '');
    setSubtitle(habit?.subtitle ?? '');
  }, [habit, visible]);

  const handleSave = () => {
    const cleanTitle = title.trim();
    const cleanSubtitle = subtitle.trim();

    if (!cleanTitle && !cleanSubtitle) {
      Alert.alert(
        'Campos incompletos',
        'Por favor ingresa el nombre del hábito y tu meta.'
      );
      return;
    }

    if (!cleanTitle) {
      Alert.alert(
        'Falta el nombre',
        'Debes llenar el nombre del hábito antes de guardar.'
      );
      return;
    }

    if (!cleanSubtitle) {
      Alert.alert(
        'Falta tu meta',
        'Debes llenar el campo "Tu meta" antes de guardar.'
      );
      return;
    }

    onSave(cleanTitle, cleanSubtitle);
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View
          style={styles.modal}
          accessible
          accessibilityLabel={habit ? 'Editar hábito' : 'Nuevo hábito'}
        >
          <Text style={styles.heading}>
            {habit ? 'Editar hábito' : 'Nuevo hábito'}
          </Text>

          <Text style={styles.description}>
            Personaliza tu hábito y establece tu meta.
          </Text>

          <Text style={styles.label}>Nombre del hábito</Text>
          <TextInput
            value={title}
            onChangeText={setTitle}
            placeholder="Ej. Entrenamiento"
            placeholderTextColor="#8A94A6"
            style={styles.input}
            maxLength={40}
            accessibilityLabel="Nombre del hábito"
            accessibilityHint="Escribe el nombre de tu hábito"
          />

          <Text style={styles.label}>Tu meta</Text>
          <TextInput
            value={subtitle}
            onChangeText={setSubtitle}
            placeholder="Ej. 1 hora"
            placeholderTextColor="#8A94A6"
            style={styles.input}
            maxLength={50}
            accessibilityLabel="Tu meta"
            accessibilityHint="Escribe la meta de tu hábito"
          />

          <Pressable
            style={styles.saveButton}
            onPress={handleSave}
            accessibilityRole="button"
            accessibilityLabel={habit ? 'Guardar cambios del hábito' : 'Agregar hábito'}
          >
            <Text style={styles.saveText}>
              {habit ? 'Guardar cambios' : 'Agregar hábito'}
            </Text>
          </Pressable>

          <Pressable
            onPress={onClose}
            style={styles.cancelButton}
            accessibilityRole="button"
            accessibilityLabel="Cancelar y cerrar formulario"
          >
            <Text style={styles.cancelText}>Cancelar</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },
  modal: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
  },
  heading: {
    color: BLUE,
    fontSize: 21,
    fontWeight: '900',
    textAlign: 'center',
    flexShrink: 1,
  },
  description: {
    color: BLUE,
    fontSize: 14,
    textAlign: 'center',
    marginTop: 12,
    marginBottom: 20,
    flexShrink: 1,
  },
  label: {
    color: BLUE,
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 7,
  },
  input: {
    minHeight: 48,
    borderWidth: 1,
    borderColor: '#8EAAEE',
    borderRadius: 12,
    padding: 13,
    color: BLUE,
    fontSize: 14,
    marginBottom: 16,
  },
  saveButton: {
    minHeight: 48,
    backgroundColor: ORANGE,
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 5,
  },
  saveText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 14,
  },
  cancelButton: {
    minHeight: 48,
    padding: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelText: {
    color: '#667085',
    fontWeight: '600',
    fontSize: 14,
  },
});
