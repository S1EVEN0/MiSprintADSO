import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  StatusBar,
} from "react-native";

const APRENDIZ = "Steven Alejandro Rojas Sánchez";
const FICHA = "3409609";
const CATEGORIAS = ["Análisis", "Diseño", "Código"];

const COLORES_CATEGORIA = {
  Análisis: { bg: "#E0F2FE", text: "#0369A1" },
  Diseño: { bg: "#F3E8FF", text: "#7E22CE" },
  Código: { bg: "#DCFCE7", text: "#15803D" },
};

export default function App() {
  const [tareas, setTareas] = useState([]);
  const [titulo, setTitulo] = useState("");
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("Análisis");
  const [mensajeAlerta, setMensajeAlerta] = useState("");

  // RF03: Cálculo de indicadores en tiempo real
  const totalTareas = tareas.length;
  const tareasCompletadas = tareas.filter((t) => t.completada).length;
  const tareasPendientes = totalTareas - tareasCompletadas;

  // HU03 & HU04: Agregar tarea con validación
  const handleAgregarTarea = () => {
    const tituloLimpio = titulo.trim();

    if (!tituloLimpio) {
      setMensajeAlerta("Debes escribir un título válido para registrar la tarea.");
      return;
    }

    const nuevaTarea = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      titulo: tituloLimpio,
      categoria: categoriaSeleccionada,
      completada: false,
    };

    setTareas((prevTareas) => [...prevTareas, nuevaTarea]);
    setTitulo("");
    setMensajeAlerta("");
  };

  // HU06: Alternar entre Pendiente y Completada sin duplicar registros
  const handleToggleEstado = (id) => {
    setTareas((prevTareas) =>
      prevTareas.map((tarea) =>
        tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea
      )
    );
  };

  // HU07: Eliminar únicamente la tarea seleccionada
  const handleEliminarTarea = (id) => {
    setTareas((prevTareas) => prevTareas.filter((tarea) => tarea.id !== id));
  };

  const renderItem = ({ item }) => {
    const badgeStyle = COLORES_CATEGORIA[item.categoria] || {
      bg: "#E2E8F0",
      text: "#334155",
    };

    return (
      <View style={[styles.card, item.completada && styles.cardCompletada]}>
        <View style={styles.cardHeader}>
          <View
            style={[styles.badge, { backgroundColor: badgeStyle.bg }]}
          >
            <Text style={[styles.badgeText, { color: badgeStyle.text }]}>
              {item.categoria}
            </Text>
          </View>

          <View
            style={[
              styles.estadoPill,
              item.completada ? styles.estadoCompletada : styles.estadoPendiente,
            ]}
          >
            <Text
              style={[
                styles.estadoText,
                item.completada
                  ? styles.estadoTextCompletada
                  : styles.estadoTextPendiente,
              ]}
            >
              {item.completada ? "Completada" : "Pendiente"}
            </Text>
          </View>
        </View>

        <Text
          style={[
            styles.tareaTitulo,
            item.completada && styles.tareaTituloCompletada,
          ]}
        >
          {item.titulo}
        </Text>

        <View style={styles.cardActions}>
          <TouchableOpacity
            style={[
              styles.btnAccion,
              item.completada ? styles.btnReabrir : styles.btnCompletar,
            ]}
            onPress={() => handleToggleEstado(item.id)}
            activeOpacity={0.8}
          >
            <Text style={styles.btnAccionText}>
              {item.completada ? "Marcar pendiente" : "Completar"}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.btnEliminar}
            onPress={() => handleEliminarTarea(item.id)}
            activeOpacity={0.8}
          >
            <Text style={styles.btnEliminarText}>Eliminar</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />

      <View style={styles.container}>
        {/* RF01 · HU01: Identidad de la aplicación */}
        <View style={styles.headerCard}>
          <Text style={styles.appTitle}>Mi Sprint ADSO</Text>
          <Text style={styles.aprendizMeta}>
            Aprendiz: {APRENDIZ} · Ficha: {FICHA}
          </Text>
        </View>

        {/* RF03 · HU08: Resumen de avance */}
        <View style={styles.resumenRow}>
          <View style={styles.resumenBox}>
            <Text style={styles.resumenNumero}>{totalTareas}</Text>
            <Text style={styles.resumenLabel}>Total</Text>
          </View>
          <View style={styles.resumenBox}>
            <Text style={[styles.resumenNumero, styles.textoPendiente]}>
              {tareasPendientes}
            </Text>
            <Text style={styles.resumenLabel}>Pendientes</Text>
          </View>
          <View style={styles.resumenBox}>
            <Text style={[styles.resumenNumero, styles.textoCompletada]}>
              {tareasCompletadas}
            </Text>
            <Text style={styles.resumenLabel}>Completadas</Text>
          </View>
        </View>

        {/* RF02 · HU02, HU03, HU04: Formulario de registro */}
        <View style={styles.formCard}>
          <Text style={styles.sectionTitle}>Nueva tarea</Text>

          <TextInput
            style={styles.input}
            placeholder="Escribe el título de la tarea..."
            placeholderTextColor="#94A3B8"
            value={titulo}
            onChangeText={(texto) => {
              setTitulo(texto);
              if (mensajeAlerta) setMensajeAlerta("");
            }}
          />

          <Text style={styles.label}>Categoría</Text>
          <View style={styles.categoriasRow}>
            {CATEGORIAS.map((cat) => {
              const activa = categoriaSeleccionada === cat;
              return (
                <TouchableOpacity
                  key={cat}
                  style={[styles.catChip, activa && styles.catChipActiva]}
                  onPress={() => setCategoriaSeleccionada(cat)}
                  activeOpacity={0.8}
                >
                  <Text
                    style={[
                      styles.catChipText,
                      activa && styles.catChipTextActiva,
                    ]}
                  >
                    {cat}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {mensajeAlerta ? (
            <Text style={styles.alertaText}>{mensajeAlerta}</Text>
          ) : null}

          <TouchableOpacity
            style={styles.btnAgregar}
            onPress={handleAgregarTarea}
            activeOpacity={0.85}
          >
            <Text style={styles.btnAgregarText}>Agregar tarea</Text>
          </TouchableOpacity>
        </View>

        {/* RF02 · HU05, HU06, HU07: Lista dinámica con FlatList */}
        <View style={styles.listaContainer}>
          <Text style={styles.sectionTitle}>Tablero de tareas</Text>

          <FlatList
            data={tareas}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            contentContainerStyle={
              tareas.length === 0 ? styles.emptyListContent : styles.listContent
            }
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <View style={styles.emptyBox}>
                <Text style={styles.emptyTitle}>Todavía no hay tareas</Text>
                <Text style={styles.emptySubtitle}>
                  Agrega una actividad desde el formulario para iniciar tu sprint.
                </Text>
              </View>
            }
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 16,
  },
  headerCard: {
    backgroundColor: "#0F172A",
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
  },
  appTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  aprendizMeta: {
    fontSize: 13,
    color: "#CBD5E1",
    marginTop: 4,
  },
  resumenRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
    marginBottom: 12,
  },
  resumenBox: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 8,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  resumenNumero: {
    fontSize: 20,
    fontWeight: "700",
    color: "#0F172A",
  },
  resumenLabel: {
    fontSize: 12,
    color: "#64748B",
    marginTop: 2,
  },
  textoPendiente: {
    color: "#D97706",
  },
  textoCompletada: {
    color: "#16A34A",
  },
  formCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 10,
  },
  input: {
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: "#0F172A",
    marginBottom: 10,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: "#334155",
    marginBottom: 8,
  },
  categoriasRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 12,
  },
  catChip: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#CBD5E1",
    backgroundColor: "#F8FAFC",
    alignItems: "center",
  },
  catChipActiva: {
    backgroundColor: "#1D4ED8",
    borderColor: "#1D4ED8",
  },
  catChipText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#334155",
  },
  catChipTextActiva: {
    color: "#FFFFFF",
  },
  alertaText: {
    color: "#DC2626",
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 10,
  },
  btnAgregar: {
    backgroundColor: "#0F172A",
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
  },
  btnAgregarText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },
  listaContainer: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 12,
    gap: 10,
  },
  emptyListContent: {
    flexGrow: 1,
    justifyContent: "center",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  cardCompletada: {
    backgroundColor: "#F1F5F9",
    borderColor: "#CBD5E1",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "700",
  },
  estadoPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  estadoPendiente: {
    backgroundColor: "#FEF3C7",
  },
  estadoCompletada: {
    backgroundColor: "#DCFCE7",
  },
  estadoText: {
    fontSize: 12,
    fontWeight: "700",
  },
  estadoTextPendiente: {
    color: "#B45309",
  },
  estadoTextCompletada: {
    color: "#15803D",
  },
  tareaTitulo: {
    fontSize: 15,
    fontWeight: "600",
    color: "#0F172A",
    marginBottom: 10,
  },
  tareaTituloCompletada: {
    textDecorationLine: "line-through",
    color: "#64748B",
  },
  cardActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 8,
  },
  btnAccion: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
  },
  btnCompletar: {
    backgroundColor: "#16A34A",
  },
  btnReabrir: {
    backgroundColor: "#D97706",
  },
  btnAccionText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
  },
  btnEliminar: {
    backgroundColor: "#FEE2E2",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
  },
  btnEliminarText: {
    color: "#B91C1C",
    fontSize: 12,
    fontWeight: "700",
  },
  emptyBox: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: "#CBD5E1",
  },
  emptyTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#334155",
  },
  emptySubtitle: {
    fontSize: 13,
    color: "#64748B",
    textAlign: "center",
    marginTop: 4,
  },
});