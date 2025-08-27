import { Button, StyleSheet, Text, View, TextInput } from 'react-native';
import React, { useState } from 'react';
import styles from './styles/styles';

export default function App() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() !== '') {
      setTasks([...tasks, task]);
      setTask('');
    }
  };

  const removeTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lista de Tareas</Text>
      
      <TextInput
        style={styles.input}
        placeholder='Escribe una tarea'
        value={task}
        onChangeText={setTask}
      />
      
      <View style={styles.button}>
        <Button title="Agregar tarea" onPress={addTask} />
      </View>

      <View style={styles.list}>
        {tasks.map((item, index) => (
          <View key={index} style={styles.task}>
            <Text style={styles.delete}>{item}</Text>
            <Button title="Eliminar" onPress={() => removeTask(index)} />
          </View>
        ))}
      </View>
    </View>
  );
}