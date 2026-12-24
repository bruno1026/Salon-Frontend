<template>
  <div class="shop-page-wrapper w-full" style="font-family: 'Outfit', sans-serif;">
    <!-- 1. BARRA SUPERIOR DE BENEFICIOS (ANNOUNCEMENT STRIP) -->
    <div class="mb-6 rounded-2xl bg-gradient-to-r from-[#240a26] via-[#3A113D] to-[#240a26] text-white/95 px-4 py-2.5 border border-pink-500/20 shadow-sm">
      <div class="flex flex-wrap items-center justify-center gap-x-8 gap-y-1.5 text-[11px] sm:text-xs font-semibold tracking-wide">
        <span class="flex items-center gap-1.5">
          <Sparkles class="w-3.5 h-3.5 text-pink-400" /> Insumos 100% Profesionales de Cabina
        </span>
        <span class="hidden sm:inline text-white/25">|</span>
        <span class="flex items-center gap-1.5">
          <Clock class="w-3.5 h-3.5 text-pink-400" /> Reserva Exclusiva de Stock por 48 Horas
        </span>
        <span class="hidden md:inline text-white/25">|</span>
        <span class="flex items-center gap-1.5">
          <ShieldCheck class="w-3.5 h-3.5 text-emerald-400" /> Paga en Línea o al Recoger en Salón
        </span>
      </div>
    </div>

    <!-- 2. HERO EDITORIAL DE BOUTIQUE DE LUJO -->
    <section class="relative overflow-hidden rounded-[28px] mb-10 bg-[#120918] text-white border border-purple-500/20 shadow-2xl">
      <!-- Iluminación ambiental suave -->
      <div class="absolute -left-24 -top-24 w-96 h-96 bg-[#c43ec7]/20 rounded-full blur-[110px] pointer-events-none"></div>
      <div class="absolute right-10 -bottom-24 w-96 h-96 bg-purple-700/25 rounded-full blur-[120px] pointer-events-none"></div>

      <div class="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center p-7 sm:p-10 lg:p-14">
        <!-- Columna Izquierda: Propuesta de Valor y CTAs (7 cols) -->
        <div class="lg:col-span-7 flex flex-col items-start">
          <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-pink-200 text-[11px] font-bold uppercase tracking-[0.2em] mb-5">
            <Sparkles class="w-3.5 h-3.5 text-[#f472b6]" /> Boutique Oficial · Leslie Uñitas & Pestañas
          </div>

          <h1
            class="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.06] mb-4 text-white"
            style="font-family: 'Cormorant Garamond', Georgia, serif;"
          >
            Belleza de Salón,
            <span class="italic bg-gradient-to-r from-[#f472b6] via-[#e879f9] to-[#c43ec7] bg-clip-text text-transparent">
              ahora en tu hogar
            </span>
          </h1>

          <p class="text-slate-300/90 text-sm sm:text-base leading-relaxed mb-7 max-w-xl">
            Descubre nuestra selección curada de esmaltes semipermanentes, limas profesionales y tratamientos de alta gama.
            Explora libremente el catálogo y crea tu cuenta gratuita para guardar tus favoritos y comprar en segundos.
          </p>

          <!-- Botones de Acción Principales -->
          <div class="flex flex-wrap items-center gap-3.5 mb-8">
            <button
              @click="scrollToCatalog"
              class="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-bold text-xs sm:text-sm uppercase tracking-wider bg-gradient-to-r from-[#c43ec7] to-[#9333ea] hover:from-[#d946ef] hover:to-[#a855f7] text-white shadow-lg shadow-pink-500/25 transition-all hover:scale-[1.02] active:scale-95"
            >
              Explorar Catálogo <ArrowRight class="w-4 h-4" />
            </button>

            <button
              v-if="saleCount > 0"
              @click="filterBySalesAndScroll"
              class="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-bold text-xs sm:text-sm uppercase tracking-wider bg-white/10 hover:bg-white/15 border border-white/20 text-white backdrop-blur-md transition-all active:scale-95"
            >
              <BadgePercent class="w-4 h-4 text-pink-400" /> Ver Ofertas ({{ saleCount }})
            </button>

            <router-link
              v-else-if="!authStore.isAuthenticated"
              to="/register"
              class="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-bold text-xs sm:text-sm uppercase tracking-wider bg-white/10 hover:bg-white/15 border border-white/20 text-white backdrop-blur-md transition-all active:scale-95"
            >
              Crear Cuenta Gratis
            </router-link>
          </div>

          <!-- Métricas de Confianza Limpias -->
          <div class="grid grid-cols-3 gap-6 pt-6 border-t border-white/10 w-full max-w-lg">
            <div>
              <div class="text-2xl sm:text-3xl font-bold text-white" style="font-family: 'Cormorant Garamond', Georgia, serif;">
                {{ products.length }}+
              </div>
              <div class="text-[10px] sm:text-[11px] uppercase tracking-widest text-slate-400 font-semibold mt-0.5">
                Productos Activos
              </div>
            </div>
            <div>
              <div class="text-2xl sm:text-3xl font-bold text-pink-300" style="font-family: 'Cormorant Garamond', Georgia, serif;">
                48h
              </div>
              <div class="text-[10px] sm:text-[11px] uppercase tracking-widest text-slate-400 font-semibold mt-0.5">
                Stock Reservado
              </div>
            </div>
            <div>
              <div class="text-2xl sm:text-3xl font-bold text-emerald-300" style="font-family: 'Cormorant Garamond', Georgia, serif;">
                100%
              </div>
              <div class="text-[10px] sm:text-[11px] uppercase tracking-widest text-slate-400 font-semibold mt-0.5">
                Calidad Cabina
              </div>
            </div>
          </div>
        </div>

        <!-- Columna Derecha: Tarjeta Destacada Editorial (5 cols) -->
        <div class="lg:col-span-5">
          <div class="relative rounded-3xl overflow-hidden border border-white/15 bg-gradient-to-br from-white/10 to-white/[0.03] backdrop-blur-xl p-5 sm:p-6 shadow-2xl">
            <div class="flex items-center justify-between mb-4">
              <span class="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-pink-300">
                <Award class="w-4 h-4" /> Recomendado por Estilistas
              </span>
              <span class="px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-[10px] font-bold uppercase tracking-wider">
                En Stock Hoy
              </span>
            </div>

            <!-- Producto Destacado Dinámico del Catálogo -->
            <div v-if="featuredProduct" class="group cursor-pointer" @click="openQuickView(featuredProduct)">
              <div class="relative h-48 sm:h-52 rounded-2xl overflow-hidden mb-4 bg-slate-900/80 border border-white/10 flex items-center justify-center">
                <img
                  v-if="featuredProduct.imageUrl && !failedImages[featuredProduct._id]"
                  :src="featuredProduct.imageUrl"
                  :alt="featuredProduct.name"
                  @error="failedImages[featuredProduct._id] = true"
                  class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div
                  v-else
                  class="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#270e2a] via-[#1a0b24] to-[#0f172a] p-4 text-center"
                >
                  <div class="w-16 h-16 rounded-full border border-pink-400/30 bg-pink-500/10 flex items-center justify-center mb-2">
                    <Sparkles class="w-7 h-7 text-pink-300" />
                  </div>
                  <span class="text-xs font-bold uppercase tracking-widest text-pink-200/80">Selección VIP</span>
                </div>

                <div v-if="featuredProduct.isOnSale" class="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-rose-600 text-white text-[11px] font-black uppercase shadow-lg inline-flex items-center gap-1">
                  <BadgePercent class="w-3.5 h-3.5" /> -{{ calculateDiscountPercent(featuredProduct) }}% OFF
                </div>
              </div>

              <div class="flex items-end justify-between gap-4">
                <div class="min-w-0">
                  <span class="text-[10px] font-bold uppercase tracking-widest text-purple-300 block mb-0.5">
                    {{ getCategoryName(featuredProduct) }}
                  </span>
                  <h3 class="text-xl font-bold text-white truncate" style="font-family: 'Cormorant Garamond', Georgia, serif;">
                    {{ featuredProduct.name }}
                  </h3>
                  <div class="flex items-baseline gap-2 mt-1">
                    <span class="text-2xl font-black text-white">
                      ${{ featuredProduct.isOnSale ? featuredProduct.salePrice : featuredProduct.price }}
                      <span class="text-xs font-medium text-slate-400">MXN</span>
                    </span>
                    <span v-if="featuredProduct.isOnSale" class="text-xs text-slate-400 line-through">
                      ${{ featuredProduct.price }}
                    </span>
                  </div>
                </div>

                <button
                  @click.stop="handleAddToCart(featuredProduct)"
                  class="flex-shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white text-[#270e2a] hover:bg-pink-50 font-extrabold text-xs uppercase tracking-wider shadow-md transition-transform active:scale-95"
                >
                  <ShoppingBag class="w-3.5 h-3.5" /> Agregar
                </button>
              </div>
            </div>

            <!-- Fallback elegante mientras carga -->
            <div v-else class="py-10 text-center">
              <Sparkles class="w-10 h-10 text-pink-400/60 mx-auto mb-3 animate-pulse" />
              <p class="text-sm text-slate-300 font-medium">Preparando nuestra colección exclusiva...</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. BARRA DE BÚSQUEDA, FILTROS Y CARRITO STICKY -->
    <div
      ref="catalogAnchorRef"
      class="sticky top-20 z-30 mb-8 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl p-4 sm:p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-lg shadow-slate-900/5 dark:shadow-black/25 transition-all"
    >
      <div class="flex flex-col lg:flex-row gap-3.5 items-stretch lg:items-center justify-between">
        <!-- Buscador -->
        <div class="relative flex-1">
          <Search class="w-4 h-4 sm:w-5 sm:h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Buscar esmaltes, limas, tratamientos o categorías..."
            class="w-full pl-11 pr-10 py-3 rounded-xl bg-slate-50 dark:bg-slate-800/90 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-[#c43ec7] focus:border-transparent text-sm transition-all"
          />
          <button
            v-if="searchQuery"
            @click="searchQuery = ''"
            class="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1"
            title="Limpiar búsqueda"
          >
            <X class="w-4 h-4" />
          </button>
        </div>

        <!-- Ordenamiento y Botón Carrito con Subtotal -->
        <div class="flex flex-wrap sm:flex-nowrap items-center gap-3">
          <div class="flex items-center gap-2 flex-1 sm:flex-none">
            <SlidersHorizontal class="w-4 h-4 text-slate-400 hidden sm:block" />
            <select
              v-model="sortBy"
              class="w-full sm:w-auto py-3 px-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/90 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#c43ec7]"
            >
              <option value="featured">Ordenar: Destacados</option>
              <option value="price_asc">Precio: Menor a Mayor</option>
              <option value="price_desc">Precio: Mayor a Menor</option>
              <option value="name_asc">Nombre: A - Z</option>
              <option value="sales">Primero Ofertas</option>
            </select>
          </div>

          <button
            @click="cartStore.toggleDrawer()"
            class="relative flex items-center justify-center gap-2.5 py-3 px-5 rounded-xl bg-gradient-to-r from-[#3A113D] to-[#6b21a8] dark:from-[#c43ec7] dark:to-[#9333ea] text-white font-bold text-sm shadow-md shadow-purple-900/20 hover:opacity-95 transition-all active:scale-95"
            title="Abrir Carrito"
          >
            <ShoppingCart class="w-4 h-4" />
            <span>Carrito</span>
            <span class="bg-white/20 backdrop-blur-sm text-white font-black text-xs px-2 py-0.5 rounded-full">
              {{ cartStore.totalCount }}
            </span>
            <span v-if="cartStore.totalAmount > 0" class="hidden md:inline text-xs font-extrabold text-pink-100 border-l border-white/25 pl-2.5">
              ${{ cartStore.totalAmount }}
            </span>
          </button>
        </div>
      </div>

      <!-- Chips de Filtro y Contador de Resultados -->
      <div class="mt-4 pt-3.5 border-t border-slate-200/70 dark:border-slate-800 flex flex-wrap items-center gap-2">
        <button
          @click="selectedStatus = 'all'"
          :class="[
            selectedStatus === 'all'
              ? 'bg-[#3A113D] text-white dark:bg-[#c43ec7] shadow-sm'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          ]"
          class="px-3.5 py-1.5 rounded-full text-xs font-bold transition-all inline-flex items-center gap-1.5"
        >
          <LayoutGrid class="w-3.5 h-3.5" /> Todos ({{ products.length }})
        </button>

        <button
          @click="selectedStatus = 'sale'"
          :class="[
            selectedStatus === 'sale'
              ? 'bg-rose-600 text-white shadow-sm'
              : 'bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-950/70'
          ]"
          class="px-3.5 py-1.5 rounded-full text-xs font-bold transition-all inline-flex items-center gap-1.5"
        >
          <BadgePercent class="w-3.5 h-3.5" /> En Oferta <span v-if="saleCount > 0">({{ saleCount }})</span>
        </button>

        <button
          @click="selectedStatus = 'new'"
          :class="[
            selectedStatus === 'new'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-950/70'
          ]"
          class="px-3.5 py-1.5 rounded-full text-xs font-bold transition-all inline-flex items-center gap-1.5"
        >
          <Sparkles class="w-3.5 h-3.5" /> Nuevos
        </button>

        <button
          @click="selectedStatus = 'instock'"
          :class="[
            selectedStatus === 'instock'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-950/70'
          ]"
          class="px-3.5 py-1.5 rounded-full text-xs font-bold transition-all inline-flex items-center gap-1.5"
        >
          <PackageCheck class="w-3.5 h-3.5" /> En Stock
        </button>

        <div v-if="availableCategories.length > 0" class="h-4 w-[1px] bg-slate-300 dark:bg-slate-700 mx-1 hidden sm:block"></div>

        <!-- Categorías dinámicas -->
        <button
          v-for="cat in availableCategories"
          :key="cat"
          @click="selectedCategory = (selectedCategory === cat ? '' : cat)"
          :class="[
            selectedCategory === cat
              ? 'bg-purple-700 text-white shadow-sm'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          ]"
          class="px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all inline-flex items-center gap-1.5"
        >
          <Tag class="w-3 h-3 opacity-75" /> {{ cat }}
        </button>

        <!-- Contador o Reset a la derecha -->
        <div class="ml-auto flex items-center gap-3">
          <button
            v-if="hasActiveFilters"
            @click="resetFilters"
            class="text-xs font-bold text-rose-500 hover:text-rose-600 flex items-center gap-1"
          >
            <X class="w-3.5 h-3.5" /> Limpiar filtros
          </button>
          <span class="text-xs font-medium text-slate-500 dark:text-slate-400 hidden md:inline">
            Mostrando <strong class="text-slate-800 dark:text-white">{{ filteredProducts.length }}</strong> de {{ products.length }}
          </span>
        </div>
      </div>
    </div>

    <!-- 4. ESTADOS DE CARGA / VACÍO -->
    <div v-if="loading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 xl:gap-7 mb-16">
      <div v-for="n in 8" :key="n" class="bg-white dark:bg-slate-800/80 rounded-3xl p-4 border border-slate-200 dark:border-slate-700/80 animate-pulse">
        <div class="w-full h-64 bg-slate-200 dark:bg-slate-700 rounded-2xl mb-4"></div>
        <div class="h-3.5 bg-slate-200 dark:bg-slate-700 rounded w-1/3 mb-3"></div>
        <div class="h-6 bg-slate-200 dark:bg-slate-700 rounded w-4/5 mb-2"></div>
        <div class="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full mb-5"></div>
        <div class="h-11 bg-slate-200 dark:bg-slate-700 rounded-xl"></div>
      </div>
    </div>

    <div v-else-if="filteredProducts.length === 0" class="text-center py-20 px-6 bg-white dark:bg-slate-800/80 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm my-8">
      <div class="w-16 h-16 mx-auto mb-4 rounded-2xl bg-pink-100 dark:bg-pink-950/50 flex items-center justify-center text-[#c43ec7]">
        <ShoppingBag class="w-8 h-8" />
      </div>
      <h3 class="text-2xl font-bold text-slate-900 dark:text-white mb-2" style="font-family: 'Cormorant Garamond', Georgia, serif;">
        No encontramos productos con esos filtros
      </h3>
      <p class="text-slate-500 dark:text-slate-400 text-sm max-w-md mx-auto mb-6">
        Prueba con otro término de búsqueda o restablece los filtros para explorar toda nuestra boutique.
      </p>
      <button
        @click="resetFilters"
        class="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#3A113D] dark:bg-[#c43ec7] text-white text-sm font-bold shadow hover:opacity-95"
      >
        Ver Todo el Catálogo
      </button>
    </div>

    <!-- 5. GRID DE PRODUCTOS LUXURY E-COMMERCE -->
    <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 xl:gap-7 mb-16">
      <article
        v-for="prod in filteredProducts"
        :key="prod._id"
        class="group relative bg-white dark:bg-slate-900/90 rounded-[24px] border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-2xl hover:shadow-purple-900/15 dark:hover:shadow-black/50 hover:border-pink-400/40 dark:hover:border-pink-500/40 transition-all duration-300 flex flex-col justify-between overflow-hidden hover:-translate-y-1.5"
      >
        <!-- Contenedor Visual de Producto -->
        <div
          class="relative w-full h-64 sm:h-72 bg-slate-100 dark:bg-slate-950 overflow-hidden flex items-center justify-center cursor-pointer"
          @click="openQuickView(prod)"
        >
          <img
            v-if="prod.imageUrl && !failedImages[prod._id]"
            :src="prod.imageUrl"
            :alt="prod.name"
            @error="failedImages[prod._id] = true"
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            loading="lazy"
          />

          <!-- Placeholder Editorial Elegante (si no hay imagen o falla) -->
          <div
            v-else
            class="relative w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#1d0c24] via-[#130a1c] to-[#0f172a]"
          >
            <div class="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(196,62,199,0.16),transparent_65%)]"></div>
            <div class="relative w-16 h-16 rounded-full border border-pink-400/25 bg-white/[0.04] backdrop-blur-sm flex items-center justify-center text-[#e879f9] mb-3 group-hover:scale-110 transition-transform duration-500 shadow-lg">
              <Sparkles class="w-7 h-7" />
            </div>
            <span class="relative text-[10px] uppercase tracking-[0.22em] font-bold text-pink-300/85">
              {{ getCategoryName(prod) }}
            </span>
            <span class="relative text-sm font-medium text-slate-300/80 mt-1" style="font-family: 'Cormorant Garamond', Georgia, serif;">
              Leslie Professional Care
            </span>
          </div>

          <!-- Overlay sutil en hover con botón Vista Rápida -->
          <div class="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
            <span class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/95 text-slate-900 text-xs font-bold shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
              <Eye class="w-3.5 h-3.5 text-[#c43ec7]" /> Vista Rápida
            </span>
          </div>

          <!-- Badges Superiores Izquierda (Oferta / Nuevo) -->
          <div class="absolute top-3.5 left-3.5 flex flex-col gap-1.5 z-10">
            <span
              v-if="prod.isOnSale"
              class="px-3 py-1 rounded-full bg-rose-600 text-white text-[11px] font-black uppercase tracking-wider shadow-lg inline-flex items-center gap-1"
            >
              <BadgePercent class="w-3.5 h-3.5" /> -{{ calculateDiscountPercent(prod) }}% OFF
            </span>
            <span
              v-else-if="prod.isNew"
              class="px-3 py-1 rounded-full bg-indigo-600 text-white text-[11px] font-black uppercase tracking-wider shadow-lg inline-flex items-center gap-1"
            >
              <Sparkles class="w-3.5 h-3.5" /> Nuevo
            </span>
          </div>

          <!-- Pill de Disponibilidad Superior Derecha -->
          <div class="absolute top-3.5 right-3.5 z-10">
            <span
              v-if="prod.availableStock > 5"
              class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950/70 backdrop-blur-md border border-emerald-400/30 text-emerald-300 text-[11px] font-bold"
            >
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              {{ prod.availableStock }} disp.
            </span>
            <span
              v-else-if="prod.availableStock > 0"
              class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/95 text-slate-950 text-[11px] font-extrabold shadow"
            >
              ¡Solo {{ prod.availableStock }}!
            </span>
            <span
              v-else
              class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-rose-600/90 backdrop-blur-md text-white text-[11px] font-bold"
            >
              Agotado
            </span>
          </div>
        </div>

        <!-- Contenido de la Tarjeta -->
        <div class="p-5 sm:p-6 flex-1 flex flex-col justify-between">
          <div>
            <!-- Categoría y Reservados -->
            <div class="flex items-center justify-between gap-2 mb-2">
              <span class="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#c43ec7] dark:text-[#f472b6] truncate">
                {{ getCategoryName(prod) }}
              </span>
              <span v-if="prod.reservedStock > 0" class="text-[11px] font-semibold text-amber-500 flex-shrink-0 inline-flex items-center gap-1">
                <Clock class="w-3 h-3" /> {{ prod.reservedStock }} res.
              </span>
            </div>

            <!-- Título Editorial -->
            <h3
              @click="openQuickView(prod)"
              class="font-bold text-slate-900 dark:text-white text-xl leading-snug mb-1.5 line-clamp-1 cursor-pointer group-hover:text-[#c43ec7] dark:group-hover:text-[#f472b6] transition-colors"
              style="font-family: 'Cormorant Garamond', Georgia, serif;"
            >
              {{ prod.name }}
            </h3>

            <!-- Descripción -->
            <p class="text-slate-500 dark:text-slate-400 text-xs leading-relaxed mb-5 line-clamp-2 min-h-[2.25rem]">
              {{ prod.description || 'Fórmula profesional de salón para el cuidado, duración y acabado impecable.' }}
            </p>
          </div>

          <!-- Precio + Stepper + Botones de Conversión -->
          <div class="pt-4 border-t border-slate-100 dark:border-slate-800">
            <div class="flex items-end justify-between gap-2 mb-4">
              <!-- Precio -->
              <div>
                <div v-if="prod.isOnSale" class="flex flex-col">
                  <div class="flex items-center gap-1.5">
                    <span class="text-xs text-slate-400 line-through">${{ prod.price }}</span>
                    <span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                      Ahorras ${{ prod.price - prod.salePrice }}
                    </span>
                  </div>
                  <span class="text-2xl font-black text-emerald-600 dark:text-emerald-400 tracking-tight">
                    ${{ prod.salePrice }} <span class="text-[11px] font-semibold text-slate-400">MXN</span>
                  </span>
                </div>
                <div v-else>
                  <span class="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                    ${{ prod.price }} <span class="text-[11px] font-semibold text-slate-400">MXN</span>
                  </span>
                </div>
              </div>

              <!-- Stepper de Cantidad -->
              <div
                v-if="prod.availableStock > 0"
                class="flex items-center rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 overflow-hidden"
              >
                <button
                  @click="decreaseQty(prod._id)"
                  class="w-7 h-8 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 font-bold text-sm transition-colors"
                  title="Disminuir cantidad"
                >
                  −
                </button>
                <span class="w-7 text-center text-xs font-extrabold text-slate-900 dark:text-white">
                  {{ productQuantities[prod._id] || 1 }}
                </span>
                <button
                  @click="increaseQty(prod._id, prod.availableStock)"
                  class="w-7 h-8 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 font-bold text-sm transition-colors"
                  title="Aumentar cantidad"
                >
                  +
                </button>
              </div>
            </div>

            <!-- Botones -->
            <div class="flex flex-col gap-2">
              <button
                @click="handleAddToCart(prod)"
                :disabled="prod.availableStock <= 0"
                class="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wider bg-gradient-to-r from-[#3A113D] to-[#6b21a8] dark:from-[#c43ec7] dark:to-[#9333ea] text-white hover:opacity-95 shadow-md shadow-purple-900/15 transition-all disabled:opacity-45 disabled:cursor-not-allowed active:scale-[0.98]"
              >
                <ShoppingBag class="w-4 h-4" />
                {{ prod.availableStock > 0 ? 'Agregar al Carrito' : 'Sin Stock Disponible' }}
              </button>

              <button
                v-if="prod.availableStock > 0"
                @click="handleBuyNow(prod)"
                class="w-full flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl font-bold text-xs uppercase tracking-wider bg-slate-100 hover:bg-slate-200/80 dark:bg-white/[0.05] dark:hover:bg-white/[0.1] text-slate-800 dark:text-pink-200 border border-slate-200/80 dark:border-white/10 transition-all active:scale-[0.98]"
              >
                Comprar Ahora <ArrowRight class="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </article>
    </div>

    <!-- 6. SECCIÓN DE CONFIANZA Y CONVERSIÓN A SERVICIOS DEL SALÓN -->
    <section class="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
      <!-- 3 Pilares de Confianza (7 cols) -->
      <div class="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div class="p-6 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div class="w-11 h-11 rounded-xl bg-pink-100 dark:bg-pink-950/60 text-[#c43ec7] flex items-center justify-center mb-4">
            <Award class="w-5 h-5" />
          </div>
          <h3 class="font-bold text-sm text-slate-900 dark:text-white mb-1.5">Calidad de Cabina</h3>
          <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Los mismos productos profesionales que nuestras especialistas aplican cada día en el salón.
          </p>
        </div>

        <div class="p-6 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div class="w-11 h-11 rounded-xl bg-purple-100 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-4">
            <Clock class="w-5 h-5" />
          </div>
          <h3 class="font-bold text-sm text-slate-900 dark:text-white mb-1.5">Reserva 48 Horas</h3>
          <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Aparta tus productos favoritos y recógelos cómodamente en recepción sin quedarte sin stock.
          </p>
        </div>

        <div class="p-6 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div class="w-11 h-11 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4">
            <Heart class="w-5 h-5" />
          </div>
          <h3 class="font-bold text-sm text-slate-900 dark:text-white mb-1.5">Asesoría Experta</h3>
          <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            ¿Dudas sobre qué producto elegir? Te orientamos por WhatsApp para resultados perfectos.
          </p>
        </div>
      </div>

      <!-- Banner CTA Agendar Cita (5 cols) -->
      <div class="lg:col-span-5 relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#270e2a] via-[#3A113D] to-[#1a0b24] text-white p-7 border border-pink-500/20 shadow-xl flex flex-col justify-between">
        <div class="absolute -right-10 -top-10 w-44 h-44 bg-pink-500/20 rounded-full blur-3xl pointer-events-none"></div>
        <div class="relative z-10">
          <span class="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-pink-300 mb-2">
            <Calendar class="w-3.5 h-3.5" /> Experiencia VIP en Salón
          </span>
          <h3 class="text-2xl sm:text-3xl font-bold leading-tight mb-2" style="font-family: 'Cormorant Garamond', Georgia, serif;">
            ¿Prefieres que lo apliquemos por ti?
          </h3>
          <p class="text-xs sm:text-sm text-slate-300 leading-relaxed mb-5">
            Agenda tu cita de uñas, pestañas o cuidado capilar y disfruta un servicio personalizado con nuestras artistas.
          </p>
        </div>

        <div class="relative z-10">
          <router-link
            to="/client/book"
            class="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-[#3A113D] hover:bg-pink-50 font-extrabold text-xs uppercase tracking-wider shadow-md transition-all active:scale-95"
          >
            Agendar Cita Ahora <ArrowRight class="w-4 h-4" />
          </router-link>
        </div>
      </div>
    </section>

    <!-- 7. MODAL DE VISTA RÁPIDA DE PRODUCTO (QUICK VIEW) -->
    <transition name="modal-fade">
      <div
        v-if="quickViewProduct"
        class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md"
        @click.self="closeQuickView"
      >
        <div class="relative w-full max-w-3xl bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-700/80 shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
          <!-- Botón Cerrar -->
          <button
            @click="closeQuickView"
            class="absolute top-4 right-4 z-20 p-2 rounded-full bg-slate-900/60 text-white hover:bg-slate-900 transition-colors"
            title="Cerrar vista rápida"
          >
            <X class="w-5 h-5" />
          </button>

          <!-- Imagen Grande -->
          <div class="relative h-72 md:h-auto min-h-[320px] bg-slate-100 dark:bg-slate-950 flex items-center justify-center">
            <img
              v-if="quickViewProduct.imageUrl && !failedImages[quickViewProduct._id]"
              :src="quickViewProduct.imageUrl"
              :alt="quickViewProduct.name"
              @error="failedImages[quickViewProduct._id] = true"
              class="w-full h-full object-cover"
            />
            <div
              v-else
              class="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#270e2a] via-[#130a1c] to-[#0f172a]"
            >
              <div class="w-20 h-20 rounded-full border border-pink-400/30 bg-pink-500/10 flex items-center justify-center text-pink-300 mb-3">
                <Sparkles class="w-9 h-9" />
              </div>
              <span class="text-xs font-bold uppercase tracking-[0.2em] text-pink-300">
                {{ getCategoryName(quickViewProduct) }}
              </span>
              <span class="text-base text-slate-300 mt-1" style="font-family: 'Cormorant Garamond', Georgia, serif;">
                Leslie Professional Care
              </span>
            </div>

            <span
              v-if="quickViewProduct.isOnSale"
              class="absolute top-4 left-4 px-3 py-1 rounded-full bg-rose-600 text-white text-xs font-black uppercase shadow-lg inline-flex items-center gap-1"
            >
              <BadgePercent class="w-3.5 h-3.5" /> -{{ calculateDiscountPercent(quickViewProduct) }}% OFF
            </span>
          </div>

          <!-- Detalles y Compra -->
          <div class="p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <span class="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#c43ec7] dark:text-[#f472b6] block mb-1.5">
                {{ getCategoryName(quickViewProduct) }}
              </span>
              <h2
                class="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white leading-tight mb-3"
                style="font-family: 'Cormorant Garamond', Georgia, serif;"
              >
                {{ quickViewProduct.name }}
              </h2>

              <!-- Stock -->
              <div class="mb-4">
                <span
                  v-if="quickViewProduct.availableStock > 0"
                  class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-xs font-bold"
                >
                  <CheckCircle class="w-3.5 h-3.5" /> {{ quickViewProduct.availableStock }} unidades disponibles ahora
                </span>
                <span
                  v-else
                  class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 text-xs font-bold"
                >
                  Agotado temporalmente
                </span>
              </div>

              <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                {{ quickViewProduct.description || 'Producto profesional seleccionado por nuestras especialistas para ofrecer durabilidad, brillo y cuidado óptimo.' }}
              </p>
            </div>

            <div class="pt-4 border-t border-slate-200 dark:border-slate-800">
              <div class="flex items-center justify-between mb-5">
                <div>
                  <div v-if="quickViewProduct.isOnSale" class="flex flex-col">
                    <span class="text-xs text-slate-400 line-through">${{ quickViewProduct.price }} MXN</span>
                    <span class="text-3xl font-black text-emerald-600 dark:text-emerald-400">
                      ${{ quickViewProduct.salePrice }} <span class="text-xs font-semibold text-slate-400">MXN</span>
                    </span>
                  </div>
                  <div v-else>
                    <span class="text-3xl font-black text-slate-900 dark:text-white">
                      ${{ quickViewProduct.price }} <span class="text-xs font-semibold text-slate-400">MXN</span>
                    </span>
                  </div>
                </div>

                <!-- Stepper -->
                <div
                  v-if="quickViewProduct.availableStock > 0"
                  class="flex items-center rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 overflow-hidden"
                >
                  <button
                    @click="decreaseQty(quickViewProduct._id)"
                    class="w-9 h-9 flex items-center justify-center font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
                  >
                    −
                  </button>
                  <span class="w-9 text-center text-sm font-extrabold text-slate-900 dark:text-white">
                    {{ productQuantities[quickViewProduct._id] || 1 }}
                  </span>
                  <button
                    @click="increaseQty(quickViewProduct._id, quickViewProduct.availableStock)"
                    class="w-9 h-9 flex items-center justify-center font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
                  >
                    +
                  </button>
                </div>
              </div>

              <div class="flex flex-col gap-2.5">
                <button
                  @click="handleAddToCart(quickViewProduct); closeQuickView()"
                  :disabled="quickViewProduct.availableStock <= 0"
                  class="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl font-bold text-xs uppercase tracking-wider bg-gradient-to-r from-[#3A113D] to-[#6b21a8] dark:from-[#c43ec7] dark:to-[#9333ea] text-white hover:opacity-95 shadow-lg disabled:opacity-45"
                >
                  <ShoppingBag class="w-4 h-4" />
                  {{ quickViewProduct.availableStock > 0 ? 'Agregar al Carrito' : 'Sin Stock' }}
                </button>
                <button
                  v-if="quickViewProduct.availableStock > 0"
                  @click="handleBuyNow(quickViewProduct); closeQuickView()"
                  class="w-full flex items-center justify-center gap-1.5 py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wider border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-pink-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Comprar Ahora <ArrowRight class="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </transition>

    <!-- 8. SLIDE-OVER CART DRAWER INTERACTIVO -->
    <transition name="drawer-slide">
      <div v-if="cartStore.isDrawerOpen" class="fixed inset-0 z-50 overflow-hidden" aria-labelledby="slide-over-title" role="dialog" aria-modal="true">
        <div
          class="fixed inset-0 bg-slate-950/65 backdrop-blur-sm transition-opacity"
          @click="cartStore.closeDrawer()"
        ></div>

        <div class="fixed inset-y-0 right-0 max-w-full flex pl-10">
          <div class="w-screen max-w-md bg-white dark:bg-slate-900 shadow-2xl flex flex-col border-l border-slate-200 dark:border-slate-800">
            <!-- Header Drawer -->
            <div class="p-6 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
              <div class="flex items-center gap-2.5">
                <div class="w-9 h-9 rounded-xl bg-pink-100 dark:bg-pink-950/60 text-[#c43ec7] flex items-center justify-center">
                  <ShoppingCart class="w-5 h-5" />
                </div>
                <div>
                  <h2 class="text-lg font-bold text-slate-900 dark:text-white leading-tight" style="font-family: 'Cormorant Garamond', Georgia, serif;">
                    Tu Carrito ({{ cartStore.totalCount }})
                  </h2>
                  <p class="text-[11px] text-slate-500 dark:text-slate-400">Reserva exclusiva de stock</p>
                </div>
              </div>
              <button
                @click="cartStore.closeDrawer()"
                class="p-2 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                <X class="w-5 h-5" />
              </button>
            </div>

            <!-- Items del Carrito -->
            <div class="flex-1 overflow-y-auto p-6 space-y-4">
              <div v-if="cartStore.isEmpty" class="text-center py-16 text-slate-400">
                <div class="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto mb-3">
                  <ShoppingCart class="w-8 h-8 opacity-40" />
                </div>
                <p class="font-bold text-slate-700 dark:text-slate-300">Tu carrito está vacío</p>
                <p class="text-xs text-slate-400 mt-1">Explora la boutique y agrega tus productos favoritos.</p>
              </div>

              <div
                v-else
                v-for="item in cartStore.items"
                :key="item.product._id"
                class="flex gap-3.5 p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50"
              >
                <div class="w-16 h-16 rounded-xl bg-slate-200 dark:bg-slate-700 overflow-hidden flex-shrink-0 flex items-center justify-center">
                  <img
                    v-if="item.product.imageUrl && !failedImages[item.product._id]"
                    :src="item.product.imageUrl"
                    :alt="item.product.name"
                    @error="failedImages[item.product._id] = true"
                    class="w-full h-full object-cover"
                  />
                  <Sparkles v-else class="w-6 h-6 text-[#c43ec7]/60" />
                </div>

                <div class="flex-1 flex flex-col justify-between min-w-0">
                  <div class="flex justify-between items-start gap-2">
                    <h4 class="font-bold text-sm text-slate-900 dark:text-white leading-tight line-clamp-1">
                      {{ item.product.name }}
                    </h4>
                    <button
                      @click="handleRemoveFromCart(item.product._id, item.product.name)"
                      class="text-rose-500 hover:text-rose-700 p-1"
                      title="Eliminar"
                    >
                      <Trash2 class="w-4 h-4" />
                    </button>
                  </div>

                  <div class="text-xs text-slate-500 dark:text-slate-400">
                    ${{ item.effectivePrice }} MXN c/u
                  </div>

                  <div class="flex items-center justify-between mt-2 pt-1.5 border-t border-slate-200/60 dark:border-slate-700/60">
                    <div class="flex items-center border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900">
                      <button
                        @click="cartStore.updateQuantity(item.product._id, item.quantity - 1)"
                        class="px-2 py-0.5 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                      >
                        −
                      </button>
                      <span class="px-2 text-xs font-bold text-slate-800 dark:text-slate-200">
                        {{ item.quantity }}
                      </span>
                      <button
                        @click="cartStore.updateQuantity(item.product._id, item.quantity + 1)"
                        class="px-2 py-0.5 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                      >
                        +
                      </button>
                    </div>

                    <span class="font-black text-sm text-emerald-600 dark:text-emerald-400">
                      ${{ item.effectivePrice * item.quantity }} MXN
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Footer Drawer -->
            <div v-if="!cartStore.isEmpty" class="p-6 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-200 dark:border-slate-700">
              <div class="flex items-center justify-between text-sm text-slate-500 dark:text-slate-400 mb-1">
                <span>Subtotal ({{ cartStore.totalCount }} piezas):</span>
                <span class="font-bold text-slate-800 dark:text-slate-200">${{ cartStore.totalAmount }} MXN</span>
              </div>
              <div class="flex items-center justify-between text-lg font-black text-slate-900 dark:text-white mb-4">
                <span>Total Estimado:</span>
                <span class="text-emerald-600 dark:text-emerald-400">${{ cartStore.totalAmount }} MXN</span>
              </div>

              <div class="flex items-start gap-2 text-[11px] text-slate-500 dark:text-slate-400 mb-4 bg-purple-50 dark:bg-purple-950/40 p-2.5 rounded-xl border border-purple-200/50 dark:border-purple-800/50">
                <Lock class="w-3.5 h-3.5 text-purple-600 dark:text-purple-400 flex-shrink-0 mt-0.5" />
                <span>Compra 100% segura. Puedes pagar en línea o al recoger en el salón vinculando tu cuenta.</span>
              </div>

              <router-link
                to="/client/cart"
                @click="cartStore.closeDrawer()"
                class="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl font-black text-sm uppercase tracking-wider bg-gradient-to-r from-[#3A113D] to-[#6b21a8] dark:from-[#c43ec7] dark:to-[#9333ea] text-white hover:opacity-95 transition-all shadow-lg active:scale-98"
              >
                Proceder al Pago <ArrowRight class="w-4 h-4" />
              </router-link>

              <button
                @click="handleClearCart"
                class="w-full mt-2.5 text-xs font-semibold text-rose-500 hover:text-rose-700 text-center py-1"
              >
                Vaciar Carrito
              </button>
            </div>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../../stores/authStore';
import { useCartStore } from '../../stores/cartStore';
import { useToastStore } from '../../stores/toastStore';
import {
  ShoppingBag,
  ShoppingCart,
  Search,
  X,
  Sparkles,
  CheckCircle,
  ArrowRight,
  Trash2,
  ShieldCheck,
  Clock,
  Heart,
  Award,
  Calendar,
  Eye,
  SlidersHorizontal,
  BadgePercent,
  PackageCheck,
  Tag,
  LayoutGrid,
  Lock,
} from 'lucide-vue-next';
import io, { Socket } from 'socket.io-client';
import Swal from 'sweetalert2';

const router = useRouter();
const authStore = useAuthStore();
const cartStore = useCartStore();
const toastStore = useToastStore();

const catalogAnchorRef = ref<HTMLElement | null>(null);
const products = ref<any[]>([]);
const loading = ref(true);
const searchQuery = ref('');
const selectedCategory = ref('');
const selectedStatus = ref<'all' | 'sale' | 'new' | 'instock'>('all');
const sortBy = ref('featured');
const quickViewProduct = ref<any | null>(null);

const productQuantities = ref<Record<string, number>>({});
const failedImages = ref<Record<string, boolean>>({});

const apiUrl = import.meta.env.VITE_API_URL || '/api';
let socket: Socket | null = null;

onMounted(() => {
  fetchProducts();
  initSocket();
});

onUnmounted(() => {
  if (socket) {
    socket.disconnect();
  }
});

const fetchProducts = async () => {
  loading.value = true;
  try {
    const res = await fetch(`${apiUrl}/products/public`);
    if (res.ok) {
      const data = await res.json();
      products.value = data.products || [];
      products.value.forEach((p) => {
        if (!productQuantities.value[p._id]) {
          productQuantities.value[p._id] = 1;
        }
      });
    }
  } catch (e) {
    console.error('Error al cargar productos:', e);
  } finally {
    loading.value = false;
  }
};

const initSocket = () => {
  if (socket) return;
  socket = io(import.meta.env.VITE_SOCKET_URL || window.location.origin, {
    withCredentials: true,
  });

  socket.on('stock:updated', (data) => {
    const prod = products.value.find((p) => p._id === data.productId);
    if (prod) {
      prod.stockTotal = data.stockTotal;
      prod.reservedStock = data.reservedStock;
      prod.availableStock = data.availableStock;
    }
  });

  socket.on('catalog:updated', () => {
    fetchProducts();
  });
};

// Producto destacado para el Hero (prioriza oferta activa, luego con stock)
const featuredProduct = computed(() => {
  if (products.value.length === 0) return null;
  const onSale = products.value.find((p) => p.isOnSale && p.availableStock > 0);
  if (onSale) return onSale;
  const inStock = products.value.find((p) => p.availableStock > 0);
  return inStock || products.value[0];
});

const saleCount = computed(() => products.value.filter((p) => p.isOnSale).length);

const hasActiveFilters = computed(() =>
  Boolean(searchQuery.value || selectedCategory.value || selectedStatus.value !== 'all' || sortBy.value !== 'featured')
);

const availableCategories = computed(() => {
  const cats = new Set<string>();
  products.value.forEach((p) => {
    const name = getCategoryName(p);
    if (name && name !== 'General') cats.add(name);
  });
  return Array.from(cats);
});

const getCategoryName = (prod: any): string => {
  if (typeof prod.category === 'object' && prod.category?.name) {
    return prod.category.name;
  }
  return 'General';
};

const calculateDiscountPercent = (prod: any): number => {
  if (!prod.price || !prod.salePrice || prod.price <= prod.salePrice) return 0;
  return Math.round(((prod.price - prod.salePrice) / prod.price) * 100);
};

const increaseQty = (productId: string, maxStock: number) => {
  const current = productQuantities.value[productId] || 1;
  if (current < maxStock) {
    productQuantities.value[productId] = current + 1;
  }
};

const decreaseQty = (productId: string) => {
  const current = productQuantities.value[productId] || 1;
  if (current > 1) {
    productQuantities.value[productId] = current - 1;
  }
};

const openQuickView = (prod: any) => {
  quickViewProduct.value = prod;
};

const closeQuickView = () => {
  quickViewProduct.value = null;
};

const scrollToCatalog = () => {
  catalogAnchorRef.value?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const filterBySalesAndScroll = () => {
  selectedStatus.value = 'sale';
  scrollToCatalog();
};

const filteredProducts = computed(() => {
  let list = [...products.value];

  if (searchQuery.value.trim()) {
    const query = searchQuery.value.toLowerCase().trim();
    list = list.filter((p) =>
      p.name.toLowerCase().includes(query) ||
      (p.description && p.description.toLowerCase().includes(query)) ||
      getCategoryName(p).toLowerCase().includes(query)
    );
  }

  if (selectedCategory.value) {
    list = list.filter((p) => getCategoryName(p) === selectedCategory.value);
  }

  if (selectedStatus.value === 'sale') {
    list = list.filter((p) => p.isOnSale);
  } else if (selectedStatus.value === 'new') {
    list = list.filter((p) => p.isNew);
  } else if (selectedStatus.value === 'instock') {
    list = list.filter((p) => p.availableStock > 0);
  }

  if (sortBy.value === 'price_asc') {
    list.sort((a, b) => (a.effectivePrice || a.price) - (b.effectivePrice || b.price));
  } else if (sortBy.value === 'price_desc') {
    list.sort((a, b) => (b.effectivePrice || b.price) - (a.effectivePrice || a.price));
  } else if (sortBy.value === 'name_asc') {
    list.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortBy.value === 'sales') {
    list.sort((a, b) => (b.isOnSale ? 1 : 0) - (a.isOnSale ? 1 : 0));
  }

  return list;
});

const resetFilters = () => {
  searchQuery.value = '';
  selectedCategory.value = '';
  selectedStatus.value = 'all';
  sortBy.value = 'featured';
};

const requireAuthForShopping = (): boolean => {
  if (!authStore.isAuthenticated) {
    const isDark = document.documentElement.classList.contains('dark');
    Swal.fire({
      icon: 'info',
      title: 'Registro requerido',
      text: 'Debes registrarte o iniciar sesión para guardar productos en tu carrito y hacer compras.',
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: 'Registrarme',
      denyButtonText: 'Iniciar Sesión',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#c43ec7',
      denyButtonColor: '#3A113D',
      cancelButtonColor: '#64748b',
      background: isDark ? '#1e293b' : '#ffffff',
      color: isDark ? '#f8fafc' : '#0f172a',
    }).then((result) => {
      if (result.isConfirmed) {
        router.push('/register');
      } else if (result.isDenied) {
        router.push('/login');
      }
    });
    return false;
  }
  return true;
};

const handleAddToCart = (prod: any) => {
  if (!requireAuthForShopping()) return;

  const qty = productQuantities.value[prod._id] || 1;
  const result = cartStore.addItem(prod, qty);

  if (result.success) {
    toastStore.cart('¡Agregado al Carrito!', {
      message: `${qty}x ${prod.name}`,
      productImage: prod.imageUrl,
      duration: 4500,
      action: {
        label: 'Ver Carrito',
        onClick: () => cartStore.openDrawer(),
      },
    });
  } else {
    toastStore.warning('Stock Limitado', {
      message: result.message,
    });
  }
};

const handleRemoveFromCart = (productId: string, productName: string) => {
  cartStore.removeItem(productId);
  toastStore.info('Producto removido', {
    message: `Se quitó "${productName}" del carrito.`,
  });
};

const handleClearCart = () => {
  cartStore.clearCart();
  toastStore.info('Carrito vaciado', {
    message: 'Se han eliminado todos los productos del carrito.',
  });
};

const handleBuyNow = (prod: any) => {
  if (!requireAuthForShopping()) return;

  const qty = productQuantities.value[prod._id] || 1;
  const result = cartStore.addItem(prod, qty);
  if (result.success) {
    router.push('/client/cart');
  }
};
</script>

<style scoped>
.drawer-slide-enter-active,
.drawer-slide-leave-active {
  transition: all 0.3s ease-in-out;
}
.drawer-slide-enter-from,
.drawer-slide-leave-to {
  opacity: 0;
  transform: translateX(100%);
}

.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.25s ease;
}
.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}
</style>
