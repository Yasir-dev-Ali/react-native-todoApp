import PageLayout from '@/component/Layout/MainLayout';

import { NativeStackScreenProps } from '@react-navigation/native-stack';
import moment from 'moment';
import React, { useEffect } from 'react';
import { Dimensions, FlatList,  ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { IStackScreen } from '../../Navigation/Stack/AllScreen';
import TodoItem from '@/component/Card/TodoItem';
import AsyncStorage from '@react-native-async-storage/async-storage';


type propsType = NativeStackScreenProps<IStackScreen, "Home">

export interface ITodoItem {
    id: number;
    title: string;
    category: string;
    date: string;
    time: string;
    notes: string;
    completed: boolean;

}



const Home = (props: propsType) => {
    const { navigation } = props;
    const { width, height } = Dimensions.get('window');
    const [todos, setTodos] = React.useState<ITodoItem[]>([]);
    const [selectedId, setSelectedId] = React.useState<number[]>([]);

   

    const getDataTodo = async () => {
        let data: any = await AsyncStorage.getItem('todoList');
        data = data ? JSON.parse(data) : [];
        setTodos(data);
    }

    useEffect(() => {
        getDataTodo();
    }, []);

    
    const handleSelect = (id: number) => {
        if (selectedId.includes(id)) {
            setSelectedId(selectedId.filter(item => item !== id));
            console.log("Deselected:", id);
        } else {
            setSelectedId([...selectedId, id]);
            
        }
    };
    const handleCompletedTask = async () => {
        if (selectedId?.length) {
            let copyTodo = [...todos];
            let updateTodo = copyTodo.map((todo) => selectedId.includes(todo.id) ? { ...todo, completed: true } : todo);
            await AsyncStorage.setItem('todoList', JSON.stringify(updateTodo));
            setTodos(updateTodo);
            setSelectedId([]);
        }
       

    };

    const handleClearCompleted = () => {
        const updatedTodos = todos.filter(todo => !todo.completed);
        setTodos(updatedTodos);
        AsyncStorage.setItem('todoList', JSON.stringify(updatedTodos));


    };


    return (
        <PageLayout>
            <ScrollView contentContainerStyle={{ paddingBottom: 50, backgroundColor: "#F2F5F9", minHeight: height }}>
                <View
                    style={{
                        height: 230,
                        backgroundColor: '#4A3780',
                        padding: 20,
                        zIndex: 1
                    }}
                >
                    <Text style={{ color: '#fff', fontSize: 16, textAlign: "center", fontWeight: "bold" }}>{moment(new Date()).format("MMMM DD, YYYY")}</Text>
                    <Text style={{ color: '#fff', fontSize: 36, textAlign: "center", fontWeight: "900", alignSelf: "center", verticalAlign: "middle", marginTop: 32 }}>My Todo List</Text>
                </View>
                <View style={styles.container}>

                    <View style={styles.main}>

                        <View style={styles.todoContainer}>
                            <FlatList
                                data={todos.filter(todo => !todo.completed)} // ✅ Only uncompleted
                                keyExtractor={(item) => item.id.toString()}
                                renderItem={({ item }) =>
                                    <TodoItem item={item}  selectedId={selectedId} handleSelect={handleSelect} />
                                }
                            />
                       


                            

                        </View>


                        <View style={{ flexDirection: "row", paddingVertical: 15, justifyContent: "space-between" }}>
                            <Text style={{ fontWeight: "bold", fontSize: 16, letterSpacing: .6, }}>
                                Completed
                            </Text>
                            <TouchableOpacity onPress={handleClearCompleted}>
                                <Text style={{ fontSize: 16, color: "red" }}>
                                    Clear All
                                </Text>
                            </TouchableOpacity>
                        </View>


                        <View style={styles.todoContainer}>
                            <FlatList
                                // data={todos.filter(todo => !todo.completed)}
                                data={todos.filter(todo => todo.completed)}
                                keyExtractor={(item) => item.id.toString()}
                                renderItem={({ item }) =>
                                    // <TodoItem item={item} />
                                    <TodoItem item={item}  selectedId={selectedId} handleSelect={handleSelect} />

                                }

                            />
                        </View>

                    </View>
                </View>
            </ScrollView>
            {selectedId?.length > 0 
                ? <TouchableOpacity style={styles.btn} onPress={ handleCompletedTask}>
                   <Text style={styles.btnText}>Add To Completed </Text>
                </TouchableOpacity>
                :<TouchableOpacity style={styles.btn} onPress={() => navigation.navigate("AddTask")}>
                   <Text style={styles.btnText}>Add New Task</Text>
                </TouchableOpacity>

            }

        </PageLayout>
    )
}


export default Home

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F2F5F9",
        paddingHorizontal: 20,
    },
    main: {
        top: -70,

    },
    todoContainer: {
        backgroundColor: "#fff",
        zIndex: 20,
        borderRadius: 15,
        // height:300
    },
    todoItem: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        padding: 18,

        borderBottomColor: "#c4c4c4"
    },
    iconContainer: {
        width: 50, height: 50, borderRadius: "50%", alignItems: "center", justifyContent: "center",
    },
    title: {
        fontWeight: "bold",
        fontSize: 16
    },
    btn: {
        backgroundColor: "#4A3780",
        position: "absolute",
        bottom: 45,
        left: 15,
        right: 15,
        paddingVertical: 15,
        borderRadius: 26
    },
    btnText: {
        textAlign: "center",
        color: "#fff",
        fontSize: 16,
        fontWeight: "bold"
    },
    time: {
        fontSize: 14
    },
})