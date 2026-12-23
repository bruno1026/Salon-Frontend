<template>
  <div
    class="auth-split-root relative w-full min-h-[calc(100vh-68px)] flex items-stretch overflow-hidden bg-slate-50 dark:bg-[#0b0d17]"
    style="font-family: 'Outfit', -apple-system, BlinkMacSystemFont, sans-serif;"
  >
    <!-- Fondo ambiental sutil -->
    <div class="pointer-events-none absolute -top-32 -left-32 w-96 h-96 rounded-full bg-[#c43ec7]/10 blur-[120px]"></div>
    <div class="pointer-events-none absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-purple-700/15 blur-[120px]"></div>

    <!-- ===================================================================== -->
    <!-- DESKTOP SPLIT-SCREEN CON CORTINA DESLIZANTE GSAP (lg+)                -->
    <!-- ===================================================================== -->
    <div class="hidden lg:block relative w-full min-h-[calc(100vh-68px)] overflow-hidden">
      <!-- CAPA BASE: DOS MITADES (IZQUIERDA = LOGIN, DERECHA = REGISTRO) -->
      <div class="grid grid-cols-2 w-full min-h-[calc(100vh-68px)]">
        <!-- MITAD IZQUIERDA: FORMULARIO LOGIN -->
        <div
          ref="loginPanelRef"
          class="flex flex-col justify-center items-center px-10 xl:px-20 py-12 bg-white dark:bg-[#0f1221] transition-colors"
        >
          <div class="w-full max-w-md login-stagger">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100/80 dark:bg-purple-950/60 border border-purple-200 dark:border-purple-800/60 text-[#3A113D] dark:text-[#f472b6] text-[11px] font-bold uppercase tracking-[0.18em] mb-4">
              <Sparkles class="w-3.5 h-3.5" /> Bienvenida de Vuelta
            </div>

            <h1
              class="text-4xl xl:text-5xl font-bold text-slate-900 dark:text-white tracking-tight leading-tight mb-2"
              style="font-family: 'Cormorant Garamond', Georgia, serif;"
            >
              Iniciar Sesión
            </h1>
            <p class="text-slate-500 dark:text-slate-400 text-sm mb-8">
              Accede a tu cuenta para gestionar tus citas, carrito y compras exclusivas.
            </p>

            <form @submit.prevent="handleLoginSubmit" class="space-y-5">
              <!-- Identificador -->
              <div>
                <label class="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                  Correo Electrónico o Teléfono
                </label>
                <div class="relative">
                  <Mail class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    v-model="loginForm.identifier"
                    type="text"
                    placeholder="ejemplo@correo.com o +521..."
                    required
                    autocomplete="username"
                    class="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#c43ec7] focus:border-transparent transition-all"
                  />
                </div>
              </div>

              <!-- Contraseña -->
              <div>
                <label class="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                  Contraseña
                </label>
                <div class="relative">
                  <Lock class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    v-model="loginForm.password"
                    :type="showLoginPass ? 'text' : 'password'"
                    placeholder="••••••••••"
                    required
                    autocomplete="current-password"
                    class="w-full pl-10 pr-11 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#c43ec7] focus:border-transparent transition-all"
                  />
                  <button
                    type="button"
                    @click="showLoginPass = !showLoginPass"
                    class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1"
                    tabindex="-1"
                  >
                    <EyeOff v-if="showLoginPass" class="w-4 h-4" />
                    <Eye v-else class="w-4 h-4" />
                  </button>
                </div>
              </div>

              <!-- Botón Submit Login -->
              <button
                type="submit"
                :disabled="loginLoading"
                class="w-full flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl font-bold text-sm uppercase tracking-wider bg-gradient-to-r from-[#3A113D] to-[#6b21a8] dark:from-[#c43ec7] dark:to-[#9333ea] text-white hover:opacity-95 shadow-lg shadow-purple-900/20 transition-all active:scale-[0.98] disabled:opacity-50"
              >
                <span>{{ loginLoading ? 'Verificando acceso...' : 'Iniciar Sesión' }}</span>
                <ArrowRight v-if="!loginLoading" class="w-4 h-4" />
              </button>
            </form>

            <div class="mt-8 pt-6 border-t border-slate-200/80 dark:border-slate-800 text-center text-sm text-slate-500 dark:text-slate-400">
              ¿Aún no tienes una cuenta?
              <button
                type="button"
                @click="switchMode('register')"
                class="ml-1 font-bold text-[#c43ec7] dark:text-[#f472b6] hover:underline cursor-pointer"
              >
                Regístrate aquí
              </button>
            </div>
          </div>
        </div>

        <!-- MITAD DERECHA: FORMULARIO REGISTRO -->
        <div
          ref="registerPanelRef"
          class="flex flex-col justify-center items-center px-10 xl:px-20 py-10 bg-white dark:bg-[#0f1221] transition-colors"
        >
          <div class="w-full max-w-md register-stagger">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-100/80 dark:bg-pink-950/60 border border-pink-200 dark:border-pink-800/60 text-[#3A113D] dark:text-[#f472b6] text-[11px] font-bold uppercase tracking-[0.18em] mb-4">
              <UserPlus class="w-3.5 h-3.5" /> Nueva Miembro VIP
            </div>

            <h2
              class="text-4xl xl:text-5xl font-bold text-slate-900 dark:text-white tracking-tight leading-tight mb-2"
              style="font-family: 'Cormorant Garamond', Georgia, serif;"
            >
              Crear Cuenta
            </h2>
            <p class="text-slate-500 dark:text-slate-400 text-sm mb-6">
              Únete a Leslie Uñitas & Pestañas para reservar citas y comprar tus productos favoritos.
            </p>

            <form @submit.prevent="handleRegisterSubmit" class="space-y-4">
              <!-- Nombre -->
              <div>
                <label class="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                  Nombre Completo
                </label>
                <div class="relative">
                  <User class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    v-model="registerForm.name"
                    type="text"
                    placeholder="Ej. María López"
                    required
                    autocomplete="name"
                    class="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#c43ec7] focus:border-transparent transition-all"
                  />
                </div>
              </div>

              <!-- Email y Teléfono -->
              <div class="grid grid-cols-1 xl:grid-cols-2 gap-3.5">
                <div>
                  <label class="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                    Correo Electrónico
                  </label>
                  <div class="relative">
                    <Mail class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      v-model="registerForm.email"
                      type="email"
                      placeholder="maria@ejemplo.com"
                      required
                      autocomplete="email"
                      class="w-full pl-10 pr-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#c43ec7] focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label class="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                    WhatsApp (E.164)
                  </label>
                  <div class="relative">
                    <Phone class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      v-model="registerForm.phone"
                      type="tel"
                      placeholder="+5215512345678"
                      required
                      autocomplete="tel"
                      class="w-full pl-10 pr-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#c43ec7] focus:border-transparent transition-all"
                    />
                  </div>
                </div>
              </div>

              <!-- Contraseña -->
              <div>
                <label class="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                  Contraseña Segura
                </label>
                <div class="relative">
                  <Lock class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    v-model="registerForm.password"
                    :type="showRegPass ? 'text' : 'password'"
                    placeholder="Mínimo 10 caracteres"
                    required
                    autocomplete="new-password"
                    class="w-full pl-10 pr-11 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#c43ec7] focus:border-transparent transition-all"
                  />
                  <button
                    type="button"
                    @click="showRegPass = !showRegPass"
                    class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1"
                    tabindex="-1"
                  >
                    <EyeOff v-if="showRegPass" class="w-4 h-4" />
                    <Eye v-else class="w-4 h-4" />
                  </button>
                </div>

                <!-- Indicadores de requisitos de contraseña en tiempo real -->
                <div class="mt-2.5 grid grid-cols-2 gap-1.5 text-[11px]">
                  <span :class="passChecks.length ? 'text-emerald-600 dark:text-emerald-400 font-semibold' : 'text-slate-400'" class="inline-flex items-center gap-1">
                    <CheckCircle class="w-3 h-3" /> 10+ caracteres
                  </span>
                  <span :class="passChecks.upperLower ? 'text-emerald-600 dark:text-emerald-400 font-semibold' : 'text-slate-400'" class="inline-flex items-center gap-1">
                    <CheckCircle class="w-3 h-3" /> Mayúscula y minúscula
                  </span>
                  <span :class="passChecks.number ? 'text-emerald-600 dark:text-emerald-400 font-semibold' : 'text-slate-400'" class="inline-flex items-center gap-1">
                    <CheckCircle class="w-3 h-3" /> Al menos 1 número
                  </span>
                  <span :class="passChecks.symbol ? 'text-emerald-600 dark:text-emerald-400 font-semibold' : 'text-slate-400'" class="inline-flex items-center gap-1">
                    <CheckCircle class="w-3 h-3" /> 1 símbolo (!@#$...)
                  </span>
                </div>
              </div>

              <!-- Botón Submit Registro -->
              <button
                type="submit"
                :disabled="registerLoading"
                class="w-full flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl font-bold text-sm uppercase tracking-wider bg-gradient-to-r from-[#c43ec7] to-[#9333ea] hover:opacity-95 text-white shadow-lg shadow-pink-500/25 transition-all active:scale-[0.98] disabled:opacity-50 mt-2"
              >
                <span>{{ registerLoading ? 'Creando tu cuenta...' : 'Crear Cuenta Gratis' }}</span>
                <ArrowRight v-if="!registerLoading" class="w-4 h-4" />
              </button>
            </form>

            <div class="mt-6 pt-5 border-t border-slate-200/80 dark:border-slate-800 text-center text-sm text-slate-500 dark:text-slate-400">
              ¿Ya tienes cuenta con nosotros?
              <button
                type="button"
                @click="switchMode('login')"
                class="ml-1 font-bold text-[#c43ec7] dark:text-[#f472b6] hover:underline cursor-pointer"
              >
                Inicia sesión
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- =================================================================== -->
      <!-- CORTINA EDITORIAL DESLIZANTE (GSAP X-PERCENT OVERLAY)               -->
      <!-- =================================================================== -->
      <div
        ref="curtainRef"
        class="absolute top-0 left-0 w-1/2 h-full z-20 overflow-hidden shadow-2xl"
      >
        <!-- Imagen editorial de fondo con parallax GSAP -->
        <img
          ref="curtainBgRef"
          :src="isRegisterMode ? registerShowcaseImg : loginShowcaseImg"
          alt="Leslie Uñitas & Pestañas"
          class="absolute inset-0 w-full h-full object-cover"
        />

        <!-- Gradiente de marca editorial -->
        <div
          class="absolute inset-0"
          style="background: linear-gradient(145deg, rgba(24, 9, 28, 0.88) 0%, rgba(58, 17, 61, 0.82) 50%, rgba(15, 23, 42, 0.94) 100%);"
        ></div>

        <!-- Decoración luminosa -->
        <div class="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-[#c43ec7]/25 blur-[90px] pointer-events-none"></div>
        <div class="absolute -left-20 -bottom-20 w-80 h-80 rounded-full bg-purple-600/25 blur-[90px] pointer-events-none"></div>

        <!-- Contenido interno de la Cortina -->
        <div
          ref="curtainContentRef"
          class="relative z-10 h-full flex flex-col justify-between p-12 xl:p-16 text-white"
        >
          <!-- Top Brand Pill -->
          <div class="flex items-center gap-2.5">
            <div class="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center">
              <Sparkles class="w-5 h-5 text-[#f472b6]" />
            </div>
            <div class="leading-none">
              <div class="text-2xl font-bold tracking-tight" style="font-family: 'Cormorant Garamond', Georgia, serif;">
                Leslie
              </div>
              <div class="text-[9px] uppercase tracking-[0.22em] text-pink-200/80 font-bold">
                Uñitas & Pestañas
              </div>
            </div>
          </div>

          <!-- Mensaje Central Dinámico -->
          <div class="my-auto max-w-md">
            <span class="inline-block text-[11px] font-bold uppercase tracking-[0.22em] text-[#f472b6] mb-3">
              {{ isRegisterMode ? 'Acceso para Clientes y Staff' : 'Experiencia de Belleza VIP' }}
            </span>

            <h2
              class="text-4xl xl:text-5xl font-semibold leading-[1.08] mb-5"
              style="font-family: 'Cormorant Garamond', Georgia, serif;"
            >
              {{ isRegisterMode ? '¿Ya formas parte de nuestra comunidad?' : '¿Primera vez en nuestra boutique?' }}
            </h2>

            <p class="text-slate-200/90 text-sm xl:text-base leading-relaxed mb-8">
              {{
                isRegisterMode
                  ? 'Inicia sesión para consultar tus citas programadas, acceder a tu carrito guardado y disfrutar beneficios exclusivos.'
                  : 'Crea tu cuenta en menos de un minuto para guardar productos en tu carrito, reservar tu stock por 48 horas y agendar tus citas en el salón.'
              }}
            </p>

            <!-- Lista de beneficios -->
            <div class="space-y-3 mb-9 text-xs xl:text-sm text-slate-200">
              <div class="flex items-center gap-2.5">
                <span class="w-6 h-6 rounded-full bg-white/10 border border-white/15 flex items-center justify-center flex-shrink-0">
                  <Calendar class="w-3.5 h-3.5 text-[#f472b6]" />
                </span>
                <span>Agendamiento rápido de servicios con recordatorio por WhatsApp</span>
              </div>
              <div class="flex items-center gap-2.5">
                <span class="w-6 h-6 rounded-full bg-white/10 border border-white/15 flex items-center justify-center flex-shrink-0">
                  <ShoppingBag class="w-3.5 h-3.5 text-[#f472b6]" />
                </span>
                <span>Carrito persistente y compra segura de insumos profesionales</span>
              </div>
              <div class="flex items-center gap-2.5">
                <span class="w-6 h-6 rounded-full bg-white/10 border border-white/15 flex items-center justify-center flex-shrink-0">
                  <ShieldCheck class="w-3.5 h-3.5 text-emerald-400" />
                </span>
                <span>Verificación segura y tickets digitales inmediatos</span>
              </div>
            </div>

            <!-- Botón de Cambio de Modo con GSAP -->
            <button
              type="button"
              @click="switchMode(isRegisterMode ? 'login' : 'register')"
              class="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/30 text-white font-extrabold text-xs uppercase tracking-[0.14em] shadow-xl transition-all hover:scale-[1.03] active:scale-95 cursor-pointer"
            >
              <ArrowLeft v-if="isRegisterMode" class="w-4 h-4" />
              <span>{{ isRegisterMode ? 'Ir a Iniciar Sesión' : 'Crear Cuenta Gratis' }}</span>
              <ArrowRight v-if="!isRegisterMode" class="w-4 h-4" />
            </button>
          </div>

          <!-- Footer sutil de la cortina -->
          <div class="text-[11px] text-slate-300/70 flex items-center justify-between border-t border-white/10 pt-5">
            <span>Estudio de Belleza & Boutique Profesional</span>
            <router-link to="/client/shop" class="text-pink-300 hover:text-white font-semibold underline-offset-4 hover:underline">
              Explorar Tienda →
            </router-link>
          </div>
        </div>
      </div>
    </div>

    <!-- ===================================================================== -->
    <!-- MÓVIL Y TABLET (< lg): DISEÑO APILADO CON TRANSICIÓN GSAP             -->
    <!-- ===================================================================== -->
    <div class="lg:hidden w-full flex flex-col justify-center px-4 sm:px-8 py-8">
      <div class="w-full max-w-md mx-auto">
        <!-- Encabezado Editorial Compacto -->
        <div class="relative overflow-hidden rounded-t-3xl bg-[#18091c] text-white p-6 border border-b-0 border-purple-500/20">
          <img
            :src="isRegisterMode ? registerShowcaseImg : loginShowcaseImg"
            alt="Leslie Salon"
            class="absolute inset-0 w-full h-full object-cover opacity-30"
          />
          <div class="absolute inset-0 bg-gradient-to-br from-[#270e2a]/90 to-slate-950/90"></div>
          <div class="relative z-10 text-center">
            <div class="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-pink-300 mb-2">
              <Sparkles class="w-3.5 h-3.5" /> Leslie Uñitas & Pestañas
            </div>
            <h1 class="text-3xl font-bold" style="font-family: 'Cormorant Garamond', Georgia, serif;">
              {{ isRegisterMode ? 'Crea tu Cuenta' : 'Bienvenida de Vuelta' }}
            </h1>
          </div>
        </div>

        <!-- Card del Formulario -->
        <div class="bg-white dark:bg-[#0f1221] rounded-b-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-2xl">
          <!-- Selector Animado Login / Registro -->
          <div class="grid grid-cols-2 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80 mb-6">
            <button
              type="button"
              @click="switchMode('login')"
              :class="[
                !isRegisterMode
                  ? 'bg-white dark:bg-[#c43ec7] text-[#3A113D] dark:text-white shadow-sm'
                  : 'text-slate-500 dark:text-slate-400'
              ]"
              class="py-2.5 rounded-lg text-xs font-extrabold uppercase tracking-wider transition-all"
            >
              Iniciar Sesión
            </button>
            <button
              type="button"
              @click="switchMode('register')"
              :class="[
                isRegisterMode
                  ? 'bg-white dark:bg-[#c43ec7] text-[#3A113D] dark:text-white shadow-sm'
                  : 'text-slate-500 dark:text-slate-400'
              ]"
              class="py-2.5 rounded-lg text-xs font-extrabold uppercase tracking-wider transition-all"
            >
              Registrarme
            </button>
          </div>

          <!-- Formulario Móvil Activo -->
          <div ref="mobileFormRef">
            <!-- LOGIN MÓVIL -->
            <form v-if="!isRegisterMode" @submit.prevent="handleLoginSubmit" class="space-y-4">
              <div>
                <label class="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                  Correo o Teléfono
                </label>
                <div class="relative">
                  <Mail class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    v-model="loginForm.identifier"
                    type="text"
                    placeholder="ejemplo@correo.com o +521..."
                    required
                    class="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#c43ec7]"
                  />
                </div>
              </div>

              <div>
                <label class="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                  Contraseña
                </label>
                <div class="relative">
                  <Lock class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    v-model="loginForm.password"
                    :type="showLoginPass ? 'text' : 'password'"
                    placeholder="••••••••••"
                    required
                    class="w-full pl-10 pr-11 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#c43ec7]"
                  />
                  <button
                    type="button"
                    @click="showLoginPass = !showLoginPass"
                    class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 p-1"
                  >
                    <EyeOff v-if="showLoginPass" class="w-4 h-4" />
                    <Eye v-else class="w-4 h-4" />
                  </button>
                </div>
              </div>

              <button
                type="submit"
                :disabled="loginLoading"
                class="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-sm uppercase tracking-wider bg-gradient-to-r from-[#3A113D] to-[#6b21a8] dark:from-[#c43ec7] dark:to-[#9333ea] text-white shadow-lg disabled:opacity-50"
              >
                {{ loginLoading ? 'Ingresando...' : 'Iniciar Sesión' }}
                <ArrowRight v-if="!loginLoading" class="w-4 h-4" />
              </button>
            </form>

            <!-- REGISTRO MÓVIL -->
            <form v-else @submit.prevent="handleRegisterSubmit" class="space-y-4">
              <div>
                <label class="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                  Nombre Completo
                </label>
                <div class="relative">
                  <User class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    v-model="registerForm.name"
                    type="text"
                    placeholder="Ej. María López"
                    required
                    class="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#c43ec7]"
                  />
                </div>
              </div>

              <div>
                <label class="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                  Correo Electrónico
                </label>
                <div class="relative">
                  <Mail class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    v-model="registerForm.email"
                    type="email"
                    placeholder="maria@ejemplo.com"
                    required
                    class="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#c43ec7]"
                  />
                </div>
              </div>

              <div>
                <label class="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                  WhatsApp (ej. +521...)
                </label>
                <div class="relative">
                  <Phone class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    v-model="registerForm.phone"
                    type="tel"
                    placeholder="+5215512345678"
                    required
                    class="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#c43ec7]"
                  />
                </div>
              </div>

              <div>
                <label class="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                  Contraseña Segura
                </label>
                <div class="relative">
                  <Lock class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    v-model="registerForm.password"
                    :type="showRegPass ? 'text' : 'password'"
                    placeholder="Mínimo 10 caracteres"
                    required
                    class="w-full pl-10 pr-11 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#c43ec7]"
                  />
                  <button
                    type="button"
                    @click="showRegPass = !showRegPass"
                    class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 p-1"
                  >
                    <EyeOff v-if="showRegPass" class="w-4 h-4" />
                    <Eye v-else class="w-4 h-4" />
                  </button>
                </div>
              </div>

              <button
                type="submit"
                :disabled="registerLoading"
                class="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-sm uppercase tracking-wider bg-gradient-to-r from-[#c43ec7] to-[#9333ea] text-white shadow-lg disabled:opacity-50"
              >
                {{ registerLoading ? 'Registrando...' : 'Crear Cuenta Gratis' }}
                <ArrowRight v-if="!registerLoading" class="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, nextTick } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useAuthStore } from '../../stores/authStore';
import { useToastStore } from '../../stores/toastStore';
import {
  Sparkles,
  Mail,
  Lock,
  User,
  Phone,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  UserPlus,
  CheckCircle,
  Calendar,
  ShoppingBag,
  ShieldCheck,
} from 'lucide-vue-next';
import gsap from 'gsap';

const route = useRoute();
const router = useRouter();
const authStore = useAuthStore();
const toastStore = useToastStore();

const apiUrl = import.meta.env.VITE_API_URL || '/api';

// Imágenes editoriales de lujo
const loginShowcaseImg =
  'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80';
const registerShowcaseImg =
  'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80';

// Estado del modo (sincronizado con la ruta /login o /register)
const isRegisterMode = ref(route.path === '/register');

// Refs para animaciones GSAP
const curtainRef = ref<HTMLElement | null>(null);
const curtainBgRef = ref<HTMLElement | null>(null);
const curtainContentRef = ref<HTMLElement | null>(null);
const loginPanelRef = ref<HTMLElement | null>(null);
const registerPanelRef = ref<HTMLElement | null>(null);
const mobileFormRef = ref<HTMLElement | null>(null);

// Formularios
const loginForm = ref({ identifier: '', password: '' });
const registerForm = ref({ name: '', email: '', phone: '', password: '' });
const showLoginPass = ref(false);
const showRegPass = ref(false);
const loginLoading = ref(false);
const registerLoading = ref(false);

// Validación visual de contraseña en tiempo real
const passChecks = computed(() => {
  const p = registerForm.value.password || '';
  return {
    length: p.length >= 10,
    upperLower: /[a-z]/.test(p) && /[A-Z]/.test(p),
    number: /\d/.test(p),
    symbol: /[\W_]/.test(p),
  };
});

// Animación GSAP de transición entre Login y Registro
const animateTransition = (toRegister: boolean, immediate = false) => {
  const duration = immediate ? 0 : 0.85;

  // Desktop Curtain Slide
  if (curtainRef.value) {
    // En Login -> Cortina a la Derecha (xPercent: 100)
    // En Registro -> Cortina a la Izquierda (xPercent: 0)
    gsap.to(curtainRef.value, {
      xPercent: toRegister ? 0 : 100,
      duration,
      ease: 'power3.inOut',
    });
  }

  if (!immediate) {
    // Efecto parallax sutil en la imagen de fondo de la cortina
    if (curtainBgRef.value) {
      gsap.fromTo(
        curtainBgRef.value,
        { scale: 1.12 },
        { scale: 1, duration: 1.1, ease: 'power2.out' }
      );
    }

    // Re-animación suave del texto de la cortina
    if (curtainContentRef.value) {
      gsap.fromTo(
        curtainContentRef.value,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.65, delay: 0.25, ease: 'power3.out' }
      );
    }

    // Entrada escalonada del formulario recién revelado
    const targetPanel = toRegister ? registerPanelRef.value : loginPanelRef.value;
    if (targetPanel) {
      gsap.fromTo(
        targetPanel.querySelectorAll('h1, h2, p, form > div, form > button'),
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.055,
          delay: 0.22,
          ease: 'power2.out',
          clearProps: 'transform',
        }
      );
    }

    // Transición móvil
    if (mobileFormRef.value) {
      gsap.fromTo(
        mobileFormRef.value,
        { opacity: 0, x: toRegister ? 24 : -24 },
        { opacity: 1, x: 0, duration: 0.45, ease: 'power2.out', clearProps: 'transform' }
      );
    }
  }
};

const switchMode = (mode: 'login' | 'register') => {
  const targetPath = mode === 'register' ? '/register' : '/login';
  if (route.path !== targetPath) {
    router.push(targetPath);
  } else {
    isRegisterMode.value = mode === 'register';
    animateTransition(isRegisterMode.value);
  }
};

// Reaccionar a cambios de ruta (/login <-> /register) sin desmontar el componente
watch(
  () => route.path,
  async (newPath) => {
    const nextIsRegister = newPath === '/register';
    if (isRegisterMode.value !== nextIsRegister) {
      isRegisterMode.value = nextIsRegister;
      await nextTick();
      animateTransition(nextIsRegister, false);
    }
  }
);

onMounted(() => {
  // Posición inicial inmediata sin salto visual
  animateTransition(isRegisterMode.value, true);

  // Animación elegante de entrada inicial de la pantalla
  if (curtainContentRef.value) {
    gsap.fromTo(
      curtainContentRef.value,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.75, ease: 'power3.out' }
    );
  }

  const initialPanel = isRegisterMode.value ? registerPanelRef.value : loginPanelRef.value;
  if (initialPanel) {
    gsap.fromTo(
      initialPanel.querySelectorAll('h1, h2, p, form > div, form > button'),
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.05, ease: 'power2.out', clearProps: 'transform' }
    );
  }
});

// Submit Login
const handleLoginSubmit = async () => {
  loginLoading.value = true;
  try {
    const res = await authStore.login(loginForm.value.identifier, loginForm.value.password);
    if (res.require2FA) {
      toastStore.info('Verificación 2FA requerida', {
        message: 'Se ha enviado un código de 6 dígitos a tu WhatsApp.',
        duration: 4500,
      });
      router.push('/verify-2fa');
    } else {
      toastStore.success('¡Bienvenida de vuelta!', {
        message: `Sesión iniciada correctamente como ${authStore.user?.name || 'usuario'}.`,
      });
      if (authStore.userRole === 'admin' || authStore.userRole === 'superadmin') {
        router.push('/admin/dashboard');
      } else {
        router.push('/client/shop');
      }
    }
  } catch (error: any) {
    toastStore.error('Error al iniciar sesión', {
      message: error.message || 'Verifica tus credenciales e intenta nuevamente.',
    });
  } finally {
    loginLoading.value = false;
  }
};

// Submit Registro
const handleRegisterSubmit = async () => {
  registerLoading.value = true;
  try {
    const res = await fetch(`${apiUrl}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(registerForm.value),
    });

    const data = await res.json();
    if (!res.ok) {
      const detailMsg = data.details?.[0]?.message;
      throw new Error(detailMsg || data.error || 'Error al registrar usuario');
    }

    toastStore.success('¡Registro Exitoso!', {
      message: 'Enviamos un código de verificación por WhatsApp a tu teléfono.',
      duration: 5000,
    });

    router.push({ path: '/verify-account', query: { phone: registerForm.value.phone } });
  } catch (error: any) {
    toastStore.error('No se pudo completar el registro', {
      message: error.message || 'Verifica los datos ingresados.',
    });
  } finally {
    registerLoading.value = false;
  }
};
</script>
