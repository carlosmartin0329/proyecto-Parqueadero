<template>
  <div class="pa-6">
    <!-- Header con botones de acción -->
    <div class="d-flex align-center justify-space-between mb-6">
      <div>
        <h1 class="text-h4 font-weight-bold mb-1">Vehículos en el Parqueadero</h1>
        <p class="text-body-2 text-grey-darken-1">
          {{ registros.length }} vehículo(s) activo(s)
        </p>
      </div>
      <div class="d-flex ga-3">
        <v-btn
          color="primary"
          size="large"
          rounded="lg"
          @click="$router.push('/admin/registros/ingreso')"
        >
          <v-icon start>mdi-plus-circle</v-icon>
          Registrar Entrada
        </v-btn>
        <v-btn
          color="success"
          size="large"
          rounded="lg"
          @click="$router.push('/admin/registros/salida')"
        >
          <v-icon start>mdi-location-exit</v-icon>
          Registrar Salida
        </v-btn>
      </div>
    </div>

    <v-card elevation="2" rounded="xl">
      <v-card-text>
        <v-data-table
          :headers="headers"
          :items="registros"
          :loading="loading"
          loading-text="Cargando registros..."
          no-data-text="No hay vehículos en el parqueadero"
        >
          <template v-slot:item.vehiculo.placa="{ item }">
            <span class="font-weight-bold">{{ item.vehiculo?.placa || '-' }}</span>
          </template>

          <template v-slot:item.vehiculo.tipo_vehiculo="{ item }">
            <v-chip :color="getColorTipo(item.vehiculo?.tipo_vehiculo)" size="small">
              {{ item.vehiculo?.tipo_vehiculo || '-' }}
            </v-chip>
          </template>

          <template v-slot:item.fecha_entrada="{ item }">
            {{ formatDateTime(item.fecha_entrada) }}
          </template>

          <template v-slot:item.actions="{ item }">
            <v-btn
              color="success"
              size="small"
              variant="tonal"
              rounded="lg"
              @click="irASalida(item.vehiculo?.placa)"
            >
              <v-icon start>mdi-logout</v-icon>
              Registrar Salida
            </v-btn>
          </template>
        </v-data-table>
      </v-card-text>
    </v-card>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import api from '@/services/api'

const router = useRouter()
const loading = ref(false)
const registros = ref<any[]>([])

const headers = [
  { title: 'Ticket', key: 'ticket_numero' },
  { title: 'Placa', key: 'vehiculo.placa' },
  { title: 'Tipo', key: 'vehiculo.tipo_vehiculo' },
  { title: 'Puesto', key: 'puesto_numero' },
  { title: 'Hora Ingreso', key: 'fecha_entrada' },
  { title: 'Acciones', key: 'actions', sortable: false }
]

function getColorTipo(tipo: string) {
  const colores: Record<string, string> = {
    'AUTO': 'primary',
    'MOTO': 'success',
    'CAMIONETA': 'info',
    'CAMION': 'warning'
  }
  return colores[tipo] || 'grey'
}

function formatDateTime(fecha: string) {
  if (!fecha) return '-'
  return new Date(fecha).toLocaleString('es-CO')
}

function irASalida(placa: string) {
  router.push('/admin/registros/salida')
}

async function fetchRegistros() {
  loading.value = true
  try {
    const { data } = await api.get('/api/registros/activos')
    registros.value = data
  } catch (error: any) {
    console.error('Error cargando registros:', error)
  } finally {
    loading.value = false
  }
}

onMounted(fetchRegistros)
</script>
