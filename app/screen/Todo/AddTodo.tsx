

// import MainLayout from '@/component/Layout/MainLayout';
// import AntDesign from '@expo/vector-icons/AntDesign';
// import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
// import MaterialIcons from '@expo/vector-icons/MaterialIcons';
// import { NativeStackScreenProps } from '@react-navigation/native-stack';
// import React from 'react';
// import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
// import { IStackScreen } from '../../Navigation/Stack/AllScreen';
// import moment from 'moment';
// import DatePicker from 'react-native-date-picker'



// interface ITodoItem {
//     id: string;
//     title: string;
//     category: "file-text" | "Trophy" | "event";
//     date: string;
//     notes?: string;
// }

// type propsType = NativeStackScreenProps<IStackScreen, "AddTask">

// const AddTask = (props: propsType) => {
//     const { navigation } = props;
//     const [field, setField] = React.useState<ITodoItem>({
//         id: "",
//         title: "",
//         category: "file-text",
//         date: new Date().toISOString(),
//         notes: ""
//     });
//     const handleChange = (key: string, value: string) => {
//         setField((prev) => ({ ...prev, [key]: value }));
//     };
//     // console.log(field);

//     const handleSave = () => {
//         // Save the todo item
//     };

//     return (
//         <MainLayout>
//             <View
//                 style={{
//                     height: 70,
//                     backgroundColor: '#4A3780',
//                     padding: 10,
//                     zIndex: 1
//                 }}
//             >
//                 <TouchableOpacity onPress={() => navigation.goBack()}>
//                     <Image style={{ position: "absolute", left: 15 }} source={require("../../../assets/images/cross.png")} />
//                 </TouchableOpacity>
//                 <Text style={{ color: '#fff', fontSize: 16, textAlign: "center", fontWeight: "900", alignSelf: "center", verticalAlign: "middle", }}>Add New Task</Text>
//             </View>
//             <ScrollView contentContainerStyle={{ minHeight: "100%" }}>
//                 <View style={styles.container}>
//                     <View style={{ marginTop: 20 }}>
//                         <Text style={styles.label}>Task Title</Text>
//                         <TextInput style={styles.textInput}
//                             placeholder='Task Title'
//                             placeholderTextColor="grey"
//                             value={field.title}
//                             onChangeText={(text) => handleChange("title", text)}
//                         />
//                     </View>
//                     {/* Date Time */}
//                     <View style={{ flexDirection: "row", alignItems: "center", gap: 50 }}>
                        
//                         <View style={{ flex: 1, }}>
//                             <DatePicker
//                                 mode='date'
//                                 date={new Date(field.date)}
//                                 onDateChange={(date) => handleChange("date", date.toISOString())}
//                             />
//                             <Text style={styles.labelDate}>Date</Text>
//                             <View style={styles.labelDateCustom} >
//                                 <Text >{moment(field.date).format("MM, DD YYYY")}</Text>
//                                 <TouchableOpacity>
//                                     <AntDesign name="calendar" size={20} color="#4A3780" />
//                                 </TouchableOpacity>
                               
//                             </View>
//                         </View>
//                         <View style={{ flex: 1 }}>
//                             <Text style={styles.labelDate}>Time</Text>
//                             <View style={styles.labelDateCustom} >
//                                 <Text >{moment(field.date).format("h:mm A")}</Text>
//                                 <TouchableOpacity>
//                                     <AntDesign name="clockcircleo" size={20} color="#4A3780" />
//                                 </TouchableOpacity>
//                             </View>

//                         </View>
//                     </View>



//                     <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
//                         <Text style={styles.label}>Category</Text>

//                         <TouchableOpacity
//                             onPress={() => handleChange("category", "file-text")}
//                             style={[styles.iconContainer, { backgroundColor: "#DBECF6", borderWidth: 3, borderColor: field.category === "file-text" ? "#4A3780" : "#DBECF6" }]}
//                         >

//                             <FontAwesome6 name="file-text" size={25} color="#194A66" />
//                         </TouchableOpacity>

//                         <TouchableOpacity style={[styles.iconContainer, { backgroundColor: "#FEF5D3", borderWidth: 3, borderColor: field.category === "Trophy" ? "#4A3780" : "#FEF5D3" }]}
//                             onPress={() => handleChange("category", "Trophy")}
//                         >
//                             <AntDesign name="Trophy" size={25} color="#403100" />
//                         </TouchableOpacity>
//                         <TouchableOpacity style={[styles.iconContainer, { backgroundColor: "#E7E2F3", borderWidth: 3, borderColor: field.category === "event" ? "#4A3780" : "#E7E2F3" }]}
//                             onPress={() => handleChange("category", "event")}
//                         >
//                             <MaterialIcons name="event" size={25} color="#4A3780" />
//                         </TouchableOpacity>

//                     </View>


//                     <View>
//                         <Text style={styles.label}>Notes</Text>
//                         <TextInput style={[styles.textInput, { textAlignVertical: 'top', height: 150 }]}
//                             placeholder='Notes'
//                             placeholderTextColor="grey"
//                             multiline
//                             numberOfLines={5}
//                             value={field.notes}
//                             onChangeText={(text) => handleChange("notes", text)}

//                         />
//                     </View>

//                 </View>
//             </ScrollView>
//             <TouchableOpacity style={styles.btn}>
//                 <Text style={styles.btnText}>{"Save"}</Text>
//             </TouchableOpacity>
//         </MainLayout>
//     )
// }

// export default AddTask
// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         backgroundColor: "#F2F5F9",
//         paddingHorizontal: 20,
//         gap: 20
//     },
//     iconContainer: {
//         width: 50, height: 50, borderRadius: "50%", alignItems: "center", justifyContent: "center",
//     },
//     label: {
//         fontSize: 14,
//         letterSpacing: .5,
//         fontWeight: "bold"
//     },
//     textInput: {
//         borderWidth: .6,
//         borderColor: "#c4c4c4",
//         padding: 12,
//         marginTop: 10,
//         borderRadius: 4,
//         backgroundColor: "#fff",
//         fontSize: 16


//     },
//     labelDate: {
//         fontSize: 14,
//         letterSpacing: .5,
//         fontWeight: "bold",
//         // textAlign: "center",
//     },
//     labelDateCustom: {
//         fontSize: 14,
//         backgroundColor: "#fff",
//         padding: 8,
//         borderWidth: 1,
//         borderColor: "#c4c4c4",
//         borderRadius: 4,
//         flexDirection: "row",
//         alignItems: "center",
//         gap: 10
//     },
//     btn: {
//         backgroundColor: "#4A3780",
//         position: "absolute",
//         bottom: 45,
//         left: 15,
//         right: 15,
//         paddingVertical: 15,
//         borderRadius: 26
//     },
//     btnText: {
//         textAlign: "center",
//         color: "#fff",
//         fontSize: 16,
//         fontWeight: "bold"
//     }

// })

import MainLayout from '@/component/Layout/MainLayout';
import AntDesign from '@expo/vector-icons/AntDesign';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View,  Alert } from 'react-native';
import { IStackScreen } from '../../Navigation/Stack/AllScreen';
import moment from 'moment';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import AsyncStorage from '@react-native-async-storage/async-storage';


interface ITodoItem {
    id: string;
    title: string;
    category: "goal" | "event" | "notes";
    date: Date;
    notes?: string;
    time: Date;
    completed: boolean;
}

type propsType = NativeStackScreenProps<IStackScreen, 'AddTask'>;

const AddTask = ({ navigation }: propsType) => {
    const [field, setField] = useState<ITodoItem>({
        id: '',
        title: '',
        category: 'event',
        date: new Date(),
        notes: '',
        time: new Date(),
        completed: false
    });

    // Picker controls
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [showTimePicker, setShowTimePicker] = useState(false);

    const handleChange = (key: keyof ITodoItem, value: any) => {
        setField((prev) => ({ ...prev, [key]: value }));
    };

   

    const handleDateChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
        if (event.type === 'set' && selectedDate) {
            // Keep the time part intact
            const updatedDate = new Date(selectedDate);
            updatedDate.setHours(field.time.getHours(), field.time.getMinutes());
            handleChange('date', updatedDate);
        }
        setShowDatePicker(false); // Close picker
    };

    const handleTimeChange = (event: DateTimePickerEvent, selectedTime?: Date) => {
        if (event.type === 'set' && selectedTime) {
            // Keep the date part intact
            const updatedTime = new Date(field.date);
            updatedTime.setHours(selectedTime.getHours(), selectedTime.getMinutes());
            handleChange('time', updatedTime);
            handleChange('date', updatedTime); // Keep date & time synced
        }
        setShowTimePicker(false); // Close picker
    };
    const handleSave = async() => {
        if (!field.title) {
            Alert.alert('Please Enter a title');
            return;
        }
        // Save Date In Local Storage
        let addItem = await AsyncStorage.getItem('todoList');
        let todoList: ITodoItem[] = addItem ? JSON.parse(addItem) : [];
        const newTodo: ITodoItem = {
            id: String(todoList.length + 1),
            title: field.title,
            category: field.category,
            date: field.date,
            notes: field.notes,
            time: field.time,
            completed: false,
        };
        todoList.unshift(newTodo);
        await AsyncStorage.setItem('todoList', JSON.stringify(todoList));
        console.log('Saved Task:', newTodo);
        navigation.goBack();
    };

    return (
        <MainLayout>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Image style={{ position: 'absolute', left: 15 }} source={require('../../../assets/images/cross.png')} />
                </TouchableOpacity>
                <Text style={styles.headerText}>Add New Task</Text>
            </View>

            <ScrollView contentContainerStyle={{ minHeight: '100%' }}>
                <View style={styles.container}>
                    {/* Title */}
                    <View style={{ marginTop: 20 }}>
                        <Text style={styles.label}>Task Title</Text>
                        <TextInput
                            style={styles.textInput}
                            placeholder="Task Title"
                            placeholderTextColor="grey"
                            value={field.title}
                            onChangeText={(text) => handleChange('title', text)}
                        />
                    </View>

                    {/* Date & Time */}
                    <View style={{ flexDirection: 'row', gap: 10 }}>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.label}>Date</Text>
                            <View style={styles.customInput}>
                                <Text style={styles.customInputText}>{moment(field.date).format('MM/DD/YYYY')}</Text>
                                <TouchableOpacity onPress={() => setShowDatePicker(true)}>
                                    <AntDesign name="calendar" size={20} color="#4A3780" />
                                </TouchableOpacity>
                            </View>
                            {showDatePicker && (
                                <DateTimePicker
                                    mode="date"
                                    
                                    value={field.date}
                                    onChange={handleDateChange}
                                />
                            )}
                        </View>

                        <View style={{ flex: 1 }}>
                            <Text style={styles.label}>Time</Text>
                            <View style={styles.customInput}>
                                <Text style={styles.customInputText}>{moment(field.time).format('hh:mm A')}</Text>
                                <TouchableOpacity onPress={() => setShowTimePicker(true)}>
                                    <AntDesign name="clockcircleo" size={20} color="#4A3780" />
                                </TouchableOpacity>
                            </View>
                            {showTimePicker && (
                                <DateTimePicker
                                    mode="time"
                                    display="default"
                                    value={field.time}
                                    onChange={handleTimeChange}
                                />
                            )}
                        </View>
                    </View>

                    {/* Category */}
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
                        <Text style={styles.label}>Category</Text>

                        <TouchableOpacity
                            onPress={() => handleChange("category", "notes")}
                            style={[styles.iconContainer, { backgroundColor: "#DBECF6", borderWidth: 3, borderColor: field.category === "notes" ? "#4A3780" : "#fff" }]}
                        >
                            <FontAwesome6 name="file-text" size={25} color="#194A66" />
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={() => handleChange("category", "goal")}
                            style={[styles.iconContainer, { backgroundColor: "#FEF5D3", borderWidth: 3, borderColor: field.category === "goal" ? "#4A3780" : "#fff" }]}>
                            <AntDesign name="Trophy" size={25} color="#403100" />
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={() => handleChange("category", "event")}
                            style={[styles.iconContainer, { backgroundColor: "#E7E2F3", borderWidth: 3, borderColor: field.category === "event" ? "#4A3780" : "#fff" }]}>
                            <MaterialIcons name="event" size={25} color="#4A3780" />
                        </TouchableOpacity>
                    </View>

                    {/* Notes */}
                    <View>
                        <Text style={styles.label}>Notes</Text>
                        <TextInput
                            style={[styles.textInput, { textAlignVertical: 'top', height: 150 }]}
                            placeholder="Notes"
                            placeholderTextColor="grey"
                            multiline
                            numberOfLines={5}
                            value={field.notes}
                            onChangeText={(text) => handleChange('notes', text)}
                        />
                    </View>
                </View>
            </ScrollView>

            {/* Save Button */}
            <TouchableOpacity style={styles.btn} onPress={handleSave}>
                <Text style={styles.btnText}>Save</Text>
            </TouchableOpacity>
        </MainLayout>
    );
};

export default AddTask;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F2F5F9',
        paddingHorizontal: 20,
        gap: 20,
    },
    header: {
        height: 70,
        backgroundColor: '#4A3780',
        padding: 10,
        zIndex: 1,
    },
    headerText: {
        color: '#fff',
        fontSize: 16,
        textAlign: 'center',
        fontWeight: '900',
        alignSelf: 'center',
        verticalAlign: 'middle',
    },
    iconContainer: {
        width: 50,
        height: 50,
        borderRadius: 50,
        alignItems: 'center',
        justifyContent: 'center',
    },
    label: {
        fontSize: 14,
        letterSpacing: 0.5,
        fontWeight: 'bold',
    },
    textInput: {
        borderWidth: 0.6,
        borderColor: '#c4c4c4',
        padding: 12,
        marginTop: 10,
        borderRadius: 4,
        backgroundColor: '#fff',
        fontSize: 16,
    },
    customInput: {
        borderWidth: 0.6,
        borderColor: '#c4c4c4',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#fff',
        marginTop: 10,
        padding: 12,
    },
    customInputText: {
        fontSize: 16,
    },
    btn: {
        backgroundColor: '#4A3780',
        position: 'absolute',
        bottom: 45,
        left: 15,
        right: 15,
        paddingVertical: 15,
        borderRadius: 26,
    },
    btnText: {
        textAlign: 'center',
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
