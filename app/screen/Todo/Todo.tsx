import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    FlatList,
    StatusBar,
} from 'react-native';

// Sample data for tasks and completed tasks

interface Task {
    id: string;
    title: string;
    date: string;
    time: string;
    icon: string;
    completed: boolean;
}

const tasks: Task[] = [
    {
        id: '1',
        title: 'Important meeting',
        date: 'July 29, 2025',
        time: '9:00 AM',
        icon: '🏆',
        completed: false,
    },
    {
        id: '2',
        title: 'Have dinner with friends',
        date: 'July 31, 2025',
        time: '8:00 PM',
        icon: '📅',
        completed: false,
    },
    {
        id: '3',
        title: 'Doing Tasks',
        date: 'July 27, 2025',
        time: '9:05 PM',
        icon: '🏆',
        completed: false,
    },
];

const completedTasks = [
    {
        id: '4',
        title: 'Meetup with client',
        date: 'August 01, 2025',
        time: '3:30 PM',
        icon: '📄',
        completed: true,
    },
    {
        id: '5',
        title: 'Dummy text',
        date: 'July 27, 2025',
        time: '9:06 PM',
        icon: '📄',
        completed: true,
    },
];

export default function Todo() {
    const renderTaskItem = ({ item }: { item: Task }) => (
        <View style={styles.task}>
            <View style={styles.iconCircle}>
                <Text style={styles.icon}>{item.icon}</Text>
            </View>
            <View style={styles.taskContent}>
                <Text style={styles.taskTitle}>{item.title}</Text>
                <Text style={styles.taskTime}>
                    {item.date}   {item.time}
                </Text>
            </View>
            <View style={styles.checkbox}></View>
        </View>
    );

    const renderCompletedItem = ({ item }: { item: Task }) => (
        <View style={styles.task}>
            <View style={[styles.iconCircle, { backgroundColor: '#E0EDFB' }]}>
                <Text style={[styles.icon, { opacity: 0.5 }]}>{item.icon}</Text>
            </View>
            <View style={styles.taskContent}>
                <Text style={styles.taskCompleted}>{item.title}</Text>
                <Text style={styles.taskTime}>
                    {item.date}   {item.time}
                </Text>
            </View>
            <View style={styles.checkboxChecked}></View>
        </View>
    );

    return (
        <View style={styles.container}>
            <StatusBar backgroundColor="#5A2BAF" barStyle="light-content" />

            <View style={styles.header}>
                <Text style={styles.date}>{new Date().toLocaleDateString()}</Text>
                <Text style={styles.title}>My Todo List</Text>
            </View>

            <View style={styles.body}>
                <View style={styles.card}>
                    <FlatList
                        data={tasks}
                        keyExtractor={(item) => item.id}
                        renderItem={renderTaskItem}
                    />
                </View>

                <View style={styles.completedRow}>
                    <Text style={styles.completedText}>Completed</Text>
                    <TouchableOpacity>
                        <Text style={styles.clearText}>Clear All</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.cardLight}>
                    <FlatList
                        data={completedTasks}
                        keyExtractor={(item) => item.id}
                        renderItem={renderCompletedItem}
                    />
                </View>

                <TouchableOpacity style={styles.button}>
                    <Text style={styles.buttonText}>Add New Task</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#5A2BAF',
    },
    header: {
        alignItems: 'center',
        paddingVertical: 20,
    },
    date: {
        color: '#fff',
        fontSize: 18,
        marginBottom: 8,
    },
    title: {
        color: '#fff',
        fontSize: 28,
        fontWeight: 'bold',
    },
    body: {
        backgroundColor: '#f6f7fb',
        flex: 1,
        padding: 16,
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 16,
        paddingVertical: 8,
        marginBottom: 24,
        elevation: 3,
    },
    cardLight: {
        backgroundColor: '#e9eff7',
        borderRadius: 16,
        paddingVertical: 8,
        marginBottom: 24,
    },
    task: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    iconCircle: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#fdf4cf',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    icon: {
        fontSize: 20,
    },
    taskContent: {
        flex: 1,
    },
    taskTitle: {
        fontWeight: 'bold',
        fontSize: 16,
    },
    taskCompleted: {
        fontWeight: 'bold',
        fontSize: 16,
        color: '#888',
        textDecorationLine: 'line-through',
    },
    taskTime: {
        fontSize: 13,
        color: '#555',
        marginTop: 2,
    },
    checkbox: {
        width: 20,
        height: 20,
        borderRadius: 4,
        borderWidth: 2,
        borderColor: '#5A2BAF',
    },
    checkboxChecked: {
        width: 20,
        height: 20,
        borderRadius: 4,
        backgroundColor: '#5A2BAF',
    },
    completedRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    completedText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#222',
    },
    clearText: {
        color: 'red',
        fontWeight: '500',
    },
    button: {
        backgroundColor: '#5A2BAF',
        paddingVertical: 14,
        borderRadius: 28,
        alignItems: 'center',
        marginTop: 10,
    },
    buttonText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 16,
    },
});
