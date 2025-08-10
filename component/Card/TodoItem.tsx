import React, { PropsWithChildren } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, Alert } from 'react-native';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import moment from 'moment';
import { ITodoItem } from '@/app/screen/Home/Home';
import AntDesign from '@expo/vector-icons/AntDesign';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Foundation from '@expo/vector-icons/Foundation';

type Iprop = PropsWithChildren<{
    item: ITodoItem
    
    selectedId?: number[]
    handleSelect: (id: number) => void

}>;

const TodoItem = ({ item, selectedId, handleSelect }: Iprop) => {

    // const isSelected = selectedId?.includes(item.id);

    const renderIcon = () => {
        switch (item.category?.toLowerCase()) {
            case 'goal':
                return (
                    <View style={[styles.iconContainer, { backgroundColor: "#F9E79F" }]}>
                        <AntDesign name="Trophy" size={25} color="#403100" />
                    </View>
                );
            case 'notes':
                return (
                    <View style={[styles.iconContainer, { backgroundColor: "#DBF3E2" }]}>
                        <FontAwesome6 name="file-text" size={25} color="#194A66" />
                    </View>
                );
            case 'event':
                return (
                    <View style={[styles.iconContainer, { backgroundColor: "#E7E2F3" }]}>
                        <MaterialIcons name="event" size={25} color="#4A3780" />
                    </View>
                );
            default:
                return (
                    <View style={[styles.iconContainer, { backgroundColor: "#ccc" }]}>
                        <FontAwesome6 name="file-text" size={25} color="#194A66" />
                    </View>
                );
        }
    };

    return (
        <View style={[styles.todoItem, { opacity: item.completed ? 0.5 : 1 }]}>
            <View style={styles.leftSection}>
                {renderIcon()}
                <View style={{ flex: 1 }}>
                    <View style={{flexDirection: "row" ,gap: 10, alignItems: "center"}}>
                    <Text style={styles.title}>{item.title}</Text>
                    {
                        item?.notes && (
                        <TouchableOpacity  onPress={() => Alert.alert("Notes", item.notes)} style={{ marginTop: 5,flexDirection: "row",  }}>
                            <Foundation name="clipboard-notes" size={20} color="gray"  />
                        </TouchableOpacity>
                        )

                        }
                    </View>
                    <View style={styles.dateTimeRow}>
                        <Text style={styles.time}>{moment(item.date).format("MMMM DD, YYYY")}</Text>
                        <Text style={styles.time}>{moment(item.time).format("h:mm A")}</Text>
                    </View>
                    {item.notes ? (
                        <Text style={styles.description}>{item.notes}</Text>
                       
                    ) : null}
                </View>
            </View>

            <View>
                {
                    item?.completed ?
                        <TouchableOpacity >
                            <Image
                                source={require("../../assets/images/check.png")}
                            />
                        </TouchableOpacity>
                        :

                        <TouchableOpacity onPress={() => handleSelect && handleSelect(item?.id)}>
                            {
                                selectedId?.includes(item?.id) ?
                                    <Image
                                        source={require("../../assets/images/check.png")}
                                    />
                                    :

                                    <Image
                                        source={require("../../assets/images/uncheck.png")}
                                    />

                            }
                        </TouchableOpacity>
                }
            </View>
        </View>
    );
};

export default TodoItem;

const styles = StyleSheet.create({
    todoItem: {
        padding: 10,
        borderBottomColor: "#ccc",
        borderBottomWidth: 0.5,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    leftSection: {
        flexDirection: "row",
        gap: 10,
        alignItems: "center",
        flex: 1,
    },
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: "center",
        alignItems: "center",
    },
    title: {
        fontSize: 16,
        fontWeight: "bold",
        flexWrap: 'wrap',
    },
    time: {
        fontSize: 14,
        color: "#666",
    },
    description: {
        fontSize: 14,
        color: "#999",
        marginTop: 4,
    },
    dateTimeRow: {
        flexDirection: "row",
        gap: 10,
    },
});
