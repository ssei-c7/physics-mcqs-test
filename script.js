/* script.js
   - Multi-page JPG generation (5 MCQs per JPG) and PDF with those JPGs
   - Unit #1 (with requested replacement Q) and Unit #11 added
   - Purple selection before Next
   - Prev button removed
*/

const QUIZ_DATA = [
  /* Unit #1 (many MCQs). One easiest question replaced with "Do you Like Physics?" (answer d index 3) */
  {
    id: "unit1",
    name: "Unit #10: Heat Capacity & Modes of Heat Transfer",
    questions: [
      { q: "Which process transfers heat in solids without actual movement of particles?", options: ["Radiation","Conduction","Convection","Reflection"], answer: 1 },
      { q: "The SI unit of specific heat capacity is:", options: ["J/kg","J/kg·K","J·m/s","N·m"], answer: 1 },
      { q: "Which method is commonly used to measure the specific heat of a liquid?", options: ["Freezing method","Method of mixtures","Refraction method","Evaporation method"], answer: 1 },
      { q: "The main reason sea breezes occur during the daytime is:", options: ["Radiation of sunlight","Convection currents","Conduction from water","Global warming"], answer: 1 },
      { q: "Do you Like Physics?", options: ["Yes","No","Absolutly Yes","Absolutly Not"], answer: 3 }, // replaced easiest Q
      { q: "Which property of water helps to regulate Earth’s temperature?", options: ["Low boiling point","High density","Large specific heat capacity","Small surface tension"], answer: 2 },
      { q: "Heat transfer that does not require a medium is called:", options: ["Convection","Conduction","Radiation","Conduction-convection"], answer: 2 },
      { q: "When magma rises due to heating in the Earth’s interior, which process is mainly involved?", options: ["Conduction","Convection","Radiation","Absorption"], answer: 1 },
      { q: "The unit of heat capacity is:", options: ["J/K","J/kg·K","J/s","J·m"], answer: 0 },
      { q: "Which surface is the best absorber of thermal radiation?", options: ["Smooth white surface","Shiny silver surface","Dull black surface","Transparent surface"], answer: 2 },
      { q: "Which device is used in the electrical method to measure specific heat?", options: ["Voltmeter and Ammeter","Thermometer and Stop watch","Barometer and Hydrometer","Galvanometer and Compass"], answer: 0 },
      { q: "The motion of tectonic plates is due to:", options: ["Conduction of heat","Radiation from the sun","Convection currents in the mantle","Friction of ocean currents"], answer: 2 },
      { q: "Global warming mainly increases:", options: ["Earthquakes","Earth’s average temperature","Lunar activity","Ocean salinity"], answer: 1 },
      { q: "Which phenomenon allows heat to travel through vacuum?", options: ["Conduction","Convection","Radiation","Expansion"], answer: 2 },
      { q: "When hot air rises and cold air takes its place, this is an example of:", options: ["Conduction","Convection","Radiation","Diffusion"], answer: 1 },
      { q: "Which has the highest specific heat capacity?", options: ["Copper","Lead","Water","Iron"], answer: 2 },
      { q: "Volcanic eruptions are closely related to:", options: ["Weather changes","Flow of magma","Reflection of sunlight","Ocean tides"], answer: 1 },
      { q: "If 2000 J of heat raises the temperature of 0.5 kg of a substance by 10 K, its specific heat capacity is:", options: ["200 J/kg·K","400 J/kg·K","500 J/kg·K","100 J/kg·K"], answer: 1 },
      { q: "A vacuum flask keeps liquids hot mainly by reducing:", options: ["Convection and conduction","Evaporation and diffusion","Friction and pressure","Density and viscosity"], answer: 0 },
      { q: "Which type of heat transfer is used in solar cookers?", options: ["Conduction","Convection","Radiation","None"], answer: 2 },
      { q: "The specific heat of water is approximately:", options: ["4200 J/kg·K","2100 J/kg·K","500 J/kg·K","900 J/kg·K"], answer: 0 },
      { q: "The rise of magma inside volcanoes is due to:", options: ["Conduction","Radiation","Convection","Diffusion"], answer: 2 },
      { q: "Which layer of the Earth mainly drives the movement of tectonic plates?", options: ["Crust","Mantle","Outer core","Inner core"], answer: 1 },
      { q: "Which method of mixtures principle is correct?", options: ["Heat lost = Heat gained","Heat lost > Heat gained","Heat lost < Heat gained","Heat lost unrelated to heat gained"], answer: 0 },
      { q: "Which phenomenon causes land to heat up faster than water during daytime?", options: ["Different density","Different specific heat capacities","Different radiation","Different convection rates"], answer: 1 },
      { q: "A shiny silver teapot is a poor absorber of heat because it:", options: ["Is smooth","Is black","Reflects most radiation","Conducts heat quickly"], answer: 2 },
      { q: "Thermal conductivity is highest in:", options: ["Gases","Liquids","Metals","Plastics"], answer: 2 },
      { q: "Which gas is NOT a greenhouse gas?", options: ["Carbon dioxide","Methane","Oxygen","Water vapour"], answer: 2 },
      { q: "A cooking pan has a copper bottom but plastic handles. This is to:", options: ["Increase conduction everywhere","Reduce weight","Conduct heat at bottom but not at handles","Increase convection"], answer: 2 },
      { q: "Global warming results in:", options: ["Decrease in sea level","Melting of glaciers","Cooling of polar regions","Decrease in temperature"], answer: 1 },
      { q: "Heat transfer in fluids takes place by:", options: ["Conduction","Radiation","Convection","None"], answer: 2 },
      { q: "Which factor causes geysers and hot springs?", options: ["Earthquake shocks","Flow of magma","Flow of heat in geothermal activities","Sunlight"], answer: 2 },
      { q: "Why does a black car become hotter in the sun than a white car?", options: ["Black surfaces emit more radiation","Black surfaces absorb more radiation","White surfaces absorb more heat","White surfaces reflect less"], answer: 1 },
      { q: "A metal spoon placed in hot tea becomes hot due to:", options: ["Conduction","Convection","Radiation","None"], answer: 0 },
      { q: "Which layer of Earth contains molten rock (magma)?", options: ["Crust","Mantle","Inner core","Atmosphere"], answer: 1 },
      { q: "The electrical heating method of measuring specific heat uses:", options: ["I²Rt","F = ma","P = F/A","W = F·d"], answer: 0 },
      { q: "The main cause of movement of tectonic plates is:", options: ["Gravitational pull of the moon","Earthquakes","Convection currents in magma","Volcanoes"], answer: 2 },
      { q: "Which method transfers heat fastest?", options: ["Conduction in solids","Convection in liquids","Radiation in vacuum","Conduction in gases"], answer: 0 },
      { q: "Which is the poorest conductor of heat?", options: ["Copper","Iron","Wood","Aluminium"], answer: 2 },
      { q: "Which of the following helps to reduce global warming?", options: ["Deforestation","Burning of fossil fuels","Planting more trees","Increased use of coal"], answer: 2 },
      { q: "Which factor explains why coastal areas have moderate climates?", options: ["High density of air","Large specific heat capacity of water","Rapid radiation from land","High thermal conductivity of air"], answer: 1 },
      { q: "What is the main driving force behind volcanic eruptions?", options: ["Cooling of lava","Pressure from gases and magma","Tidal forces","Earthquakes only"], answer: 1 },
      { q: "In the method of mixtures, temperature is measured with:", options: ["Barometer","Thermometer","Voltmeter","Hydrometer"], answer: 1 },
      { q: "Which type of radiation has the highest energy?", options: ["Infrared","Visible light","Gamma rays","Ultraviolet"], answer: 2 },
      { q: "Which everyday application is based on convection?", options: ["Ironing clothes","Room heater warming air","Cooking with a metal pan","Shiny surfaces on thermos"], answer: 1 },
      { q: "Why is a desert extremely hot in the day but very cold at night?", options: ["Low conduction of sand","Low specific heat of sand","High radiation of sand","Convection currents"], answer: 1 },
      { q: "Which law is applied in calculating heat lost and gained?", options: ["Newton’s 2nd law","Principle of conservation of energy","Archimedes’ principle","Law of gravitation"], answer: 1 },
      { q: "The rise of smoke from a fire is an example of:", options: ["Conduction","Convection","Radiation","Diffusion"], answer: 1 },
      { q: "Which is the most effective method of heat transfer from the Sun to Earth?", options: ["Conduction","Convection","Radiation","Reflection"], answer: 2 },
      { q: "Which factor causes earthquakes along with volcanic eruptions?", options: ["Movement of tectonic plates","Conduction of heat in crust","Cooling of magma","Rotation of Earth"], answer: 0 }
    ]
  },

  /* Unit #11: Thermal Transformation (as provided) */
  {
    id: "unit11",
    name: "Unit #11: Thermal Transformation",
    questions: [
      { q: "According to the kinetic theory of matter, particles of matter are:", options: ["At rest","In continuous random motion","Arranged in fixed positions","Without energy"], answer: 1 },
      { q: "Which process changes liquid into gas below its boiling point?", options: ["Condensation","Freezing","Evaporation","Sublimation"], answer: 2 },
      { q: "Thermal expansion of liquids is measured using:", options: ["Hydrometer","Manometer","Dilatometer","Thermometer"], answer: 2 },
      { q: "Which factor increases the rate of evaporation?", options: ["Decrease in surface area","Increase in humidity","Decrease in temperature","Increase in wind speed"], answer: 3 },
      { q: "Which type of heat is absorbed during melting without a change in temperature?", options: ["Sensible heat","Latent heat of fusion","Latent heat of vaporization","Specific heat"], answer: 1 },
      { q: "The pressure exerted by a gas is due to:", options: ["Attraction between gas particles","Collisions of gas molecules with container walls","Weight of gas molecules","Gravity"], answer: 1 },
      { q: "A steel bridge expands in summer due to:", options: ["Evaporation","Thermal expansion","Conduction","Radiation"], answer: 1 },
      { q: "The boiling point of water at normal atmospheric pressure is:", options: ["0 °C","50 °C","100 °C","273 K"], answer: 2 },
      { q: "Which of the following has a fixed shape but not a fixed volume?", options: ["Solid","Liquid","Gas","Plasma"], answer: 0 },
      { q: "The process opposite to evaporation is:", options: ["Melting","Condensation","Boiling","Freezing"], answer: 1 },
      { q: "Which real-life application uses thermal expansion?", options: ["Steam engines","Railway tracks with gaps","Evaporation cooling","Water boiling"], answer: 1 },
      { q: "Latent heat of vaporization is absorbed during:", options: ["Freezing","Condensation","Boiling","Melting"], answer: 2 },
      { q: "At absolute zero (0 K), the kinetic energy of particles is:", options: ["Maximum","Minimum but not zero","Zero","Infinite"], answer: 2 },
      { q: "Which factor does not affect evaporation?", options: ["Surface area","Wind speed","Temperature","Colour of the liquid"], answer: 3 },
      { q: "Why does a wet hand feel cooler?", options: ["Evaporation of water absorbs heat","Water has low specific heat","Radiation of water increases","Thermal expansion of skin"], answer: 0 },
      { q: "Which gas law explains pressure exerted by gas molecules?", options: ["Newton’s law","Boyle’s law","Archimedes’ principle","Pascal’s law"], answer: 1 },
      { q: "The SI unit of latent heat is:", options: ["J/kg","J·m","W/s","N/m²"], answer: 0 },
      { q: "The change of state from solid directly into gas is:", options: ["Evaporation","Sublimation","Condensation","Fusion"], answer: 1 },
      { q: "A thermostat works on the principle of:", options: ["Convection","Radiation","Thermal expansion of metals","Evaporation"], answer: 2 },
      { q: "The boiling of water is different from evaporation because:", options: ["It occurs at all temperatures","It occurs only at 0 °C","It occurs throughout the liquid at a fixed temperature","It requires no heat"], answer: 2 },
      { q: "Which of the following expands the most on heating?", options: ["Solids","Liquids","Gases","Plasma"], answer: 2 },
      { q: "Which application of evaporation is correct?", options: ["Cooling in refrigerator","Heating in iron rod","Expansion of steel bridges","Melting of ice"], answer: 0 },
      { q: "Latent heat of fusion refers to:", options: ["Heat absorbed in melting","Heat released in freezing","Both (a) and (b)","None"], answer: 2 },
      { q: "Why does milk spill over when boiled?", options: ["It evaporates faster than water","Water molecules contract","Air pressure decreases","Steam forms foam and expands"], answer: 3 },
      { q: "Which device uses expansion of liquids for temperature measurement?", options: ["Barometer","Thermometer","Hydrometer","Manometer"], answer: 1 },
      { q: "Superconductivity means:", options: ["Zero resistance to electric current","High resistance to current","High conductivity at all temperatures","Infinite resistance"], answer: 0 },
      { q: "The latent heat of vaporization of water is approximately:", options: ["80 J/g","2260 J/g","500 J/g","4200 J/g"], answer: 1 },
      { q: "Boiling takes place when:", options: ["Evaporation is complete","Vapour pressure equals atmospheric pressure","Temperature falls","Heat capacity is maximum"], answer: 1 },
      { q: "Which expansion is greater: linear, areal, or volumetric?", options: ["Linear","Areal","Volumetric","All equal"], answer: 2 },
      { q: "When ice melts, its temperature:", options: ["Increases","Decreases","Remains constant","Becomes negative"], answer: 2 },
      { q: "Which type of matter has the weakest intermolecular forces?", options: ["Solids","Liquids","Gases","Crystals"], answer: 2 },
      { q: "Why do electric wires sag in summer?", options: ["Convection","Conduction","Thermal expansion","Evaporation"], answer: 2 },
      { q: "Pressure cooker reduces cooking time because:", options: ["Pressure increases boiling point of water","Temperature decreases inside","Steam condenses quickly","Latent heat decreases"], answer: 0 },
      { q: "Sublimation is the change of state from:", options: ["Solid to liquid","Solid to gas","Liquid to gas","Liquid to solid"], answer: 1 },
      { q: "Which factor decreases the rate of evaporation?", options: ["High temperature","High humidity","Large surface area","Strong winds"], answer: 1 },
      { q: "Thermal expansion in liquids is measured by:", options: ["Rise of liquid in capillary tube","Weight of liquid","Colour of liquid","Pressure of liquid"], answer: 0 },
      { q: "The energy absorbed or released during a change of state is called:", options: ["Kinetic energy","Latent heat","Potential energy","Thermal energy"], answer: 1 },
      { q: "An air balloon expands when heated because:", options: ["Gas particles stop colliding","Gas pressure decreases","Gas molecules move faster and spread apart","Gravity decreases"], answer: 2 },
      { q: "Which factor explains why land breeze occurs at night?", options: ["Conduction of soil","Different specific heats of land and water","Convection in atmosphere","Expansion of gases"], answer: 1 },
      { q: "The SI unit of pressure is:", options: ["Watt","Newton","Pascal","Joule"], answer: 2 },
      { q: "Which of these is a consequence of thermal expansion in everyday life?", options: ["Bursting of water pipes in winter","Cooling by evaporation","Boiling of water","Latent heat absorption"], answer: 0 },
      { q: "Why do we feel cool when sweat evaporates?", options: ["Body temperature decreases","Latent heat of vaporization is absorbed from the skin","Air temperature decreases","Blood pressure decreases"], answer: 1 },
      { q: "The latent heat of fusion of ice is approximately:", options: ["2260 J/g","80 J/g","100 J/g","4200 J/g"], answer: 1 },
      { q: "Which state of matter has fixed volume but no fixed shape?", options: ["Solid","Liquid","Gas","Plasma"], answer: 1 },
      { q: "The phenomenon of superconductivity occurs at:", options: ["High temperature","Low temperature","Room temperature","100 °C"], answer: 1 },
      { q: "The increase in volume of a substance due to heating is called:", options: ["Evaporation","Expansion","Radiation","Condensation"], answer: 1 },
      { q: "Which law is applied in gases when temperature increases at constant volume?", options: ["Boyle’s law","Pascal’s law","Charles’ law","Joule’s law"], answer: 2 },
      { q: "Which has the weakest intermolecular force?", options: ["Solid ice","Steam","Liquid water","Crystals"], answer: 1 },
      { q: "An example of evaporation in daily life is:", options: ["Melting of ice","Drying of clothes","Boiling of water","Sublimation of iodine"], answer: 1 },
      { q: "The reason alcohol thermometers are more sensitive than mercury thermometers is:", options: ["Alcohol has lower density","Alcohol expands more on heating","Mercury conducts heat faster","Alcohol evaporates easily"], answer: 1 }
    ]
  },
  {
  id: "unit12",
  name: "Unit #12: Waves",
  questions: [
    { q: "A disturbance that transfers energy from one point to another without transfer of matter is called:", options: ["Current","Wave","Sound","Pulse"], answer: 1 },
    { q: "Waves in which particles of medium vibrate perpendicular to direction of propagation are:", options: ["Longitudinal waves","Transverse waves","Mechanical waves","Electromagnetic waves"], answer: 1 },
    { q: "Which waves can travel through vacuum?", options: ["Sound waves","Water waves","Electromagnetic waves","Mechanical waves"], answer: 2 },
    { q: "The distance between two successive crests of a wave is:", options: ["Amplitude","Frequency","Wavelength","Period"], answer: 2 },
    { q: "Which type of wave is produced in a rope when shaken up and down?", options: ["Transverse wave","Longitudinal wave","Standing wave","Electromagnetic wave"], answer: 0 },
    { q: "The number of waves passing a point per second is called:", options: ["Frequency","Velocity","Wavelength","Time period"], answer: 0 },
    { q: "Tsunamis are caused by:", options: ["Wind pressure","Earthquakes under sea","Moonlight reflection","Rainfall"], answer: 1 },
    { q: "Which property of a wave determines its loudness?", options: ["Amplitude","Frequency","Wavelength","Velocity"], answer: 0 },
    { q: "A water wave is an example of:", options: ["Longitudinal wave only","Transverse wave only","Both longitudinal and transverse","Electromagnetic wave"], answer: 2 },
    { q: "The SI unit of frequency is:", options: ["Hertz","Joule","Newton","Pascal"], answer: 0 },
    { q: "The product of wavelength and frequency gives:", options: ["Velocity","Amplitude","Period","Energy"], answer: 0 },
    { q: "Which property is common to all waves?", options: ["Carrying mass","Carrying energy","Increasing temperature","Reducing pressure"], answer: 1 },
    { q: "Waves produced in a stretched slinky by pushing it forward and backward are:", options: ["Transverse","Longitudinal","Stationary","Surface"], answer: 1 },
    { q: "Which wave does not require medium for propagation?", options: ["Sound wave","Water wave","Electromagnetic wave","Seismic wave"], answer: 2 },
    { q: "The height of a crest or depth of a trough from the mean position is:", options: ["Amplitude","Wavelength","Frequency","Period"], answer: 0 },
    { q: "When two waves meet, the phenomenon is called:", options: ["Refraction","Reflection","Interference","Diffraction"], answer: 2 },
    { q: "The time taken by one wave to pass a point is:", options: ["Frequency","Wavelength","Period","Amplitude"], answer: 2 },
    { q: "The bending of waves around an obstacle is:", options: ["Reflection","Diffraction","Interference","Refraction"], answer: 1 },
    { q: "In electromagnetic waves, the electric and magnetic fields are:", options: ["Parallel","Perpendicular to each other and wave direction","In same direction","Opposite"], answer: 1 },
    { q: "The energy of a wave depends mainly on:", options: ["Amplitude","Wavelength","Velocity","Frequency"], answer: 0 },
    { q: "What is the frequency of a wave with time period 0.01s?", options: ["10 Hz","50 Hz","100 Hz","200 Hz"], answer: 2 },
    { q: "The point of maximum disturbance in a wave is called:", options: ["Crest","Trough","Node","Antinode"], answer: 0 },
    { q: "The point of zero disturbance in a wave is:", options: ["Antinode","Node","Crest","Trough"], answer: 1 },
    { q: "Which waves are responsible for transmission of TV and radio signals?", options: ["Sound waves","Water waves","Electromagnetic waves","Surface waves"], answer: 2 },
    { q: "A sound wave in air is an example of:", options: ["Transverse wave","Longitudinal wave","Standing wave","Electromagnetic wave"], answer: 1 },
    { q: "Which type of wave causes earthquakes?", options: ["Water wave","Seismic wave","Electromagnetic wave","Transverse rope wave"], answer: 1 },
    { q: "The unit of wave velocity is:", options: ["m/s","J/s","Hz","N/m"], answer: 0 },
    { q: "A tsunami travels at very high:", options: ["Amplitude","Velocity","Frequency","Period"], answer: 1 },
    { q: "Which property is not a wave characteristic?", options: ["Wavelength","Frequency","Mass","Amplitude"], answer: 2 },
    { q: "The frequency of a wave is 50 Hz, wavelength 2 m. Speed is:", options: ["25 m/s","50 m/s","100 m/s","200 m/s"], answer: 2 },
    { q: "If two crests meet, the interference is:", options: ["Constructive","Destructive","Neutral","Negative"], answer: 0 },
    { q: "Which waves cannot be polarized?", options: ["Transverse","Longitudinal","Light","Water waves"], answer: 1 },
    { q: "A vibrating string produces:", options: ["Sound wave","Water wave","Light wave","Electromagnetic wave"], answer: 0 },
    { q: "The phenomenon that proves waves carry energy but not matter is:", options: ["Light travel in vacuum","Rope experiment","Seismic waves","Electromagnetic radiation"], answer: 1 },
    { q: "In water waves, particles move in:", options: ["Straight line","Circular path","Random path","Forward direction"], answer: 1 },
    { q: "Which wave is fastest?", options: ["Sound wave","Seismic wave","Light wave","Water wave"], answer: 2 },
    { q: "The SI unit of wavelength is:", options: ["Hz","m","s","J"], answer: 1 },
    { q: "The SI unit of amplitude is:", options: ["J","m","Hz","Pa"], answer: 1 },
    { q: "Which waves are used in X-rays?", options: ["Electromagnetic waves","Mechanical waves","Longitudinal waves","Transverse rope waves"], answer: 0 },
    { q: "Which type of wave is light?", options: ["Transverse electromagnetic","Longitudinal","Surface","Mechanical"], answer: 0 },
    { q: "The distance between two nodes in a stationary wave is:", options: ["λ","λ/2","λ/4","2λ"], answer: 1 },
    { q: "The number of vibrations in 1 second is:", options: ["Period","Frequency","Amplitude","Velocity"], answer: 1 },
    { q: "The velocity of a wave depends on:", options: ["Medium","Amplitude","Frequency","Wavelength"], answer: 0 },
    { q: "In electromagnetic waves, energy is transported by:", options: ["Particles","Vibration","Electric and magnetic fields","Air molecules"], answer: 2 },
    { q: "Which property is same for all electromagnetic waves in vacuum?", options: ["Wavelength","Frequency","Speed","Energy"], answer: 2 },
    { q: "Tsunamis are destructive because of their:", options: ["Large amplitude","High frequency","Short wavelength","High pitch"], answer: 0 },
    { q: "The time for one complete vibration is:", options: ["Period","Frequency","Amplitude","Crest"], answer: 0 },
    { q: "Which wave property is related to pitch of sound?", options: ["Amplitude","Frequency","Wavelength","Velocity"], answer: 1 },
    { q: "Which property remains constant when a wave changes medium?", options: ["Frequency","Velocity","Wavelength","Amplitude"], answer: 0 },
    { q: "Which of the following is not an electromagnetic wave?", options: ["X-ray","Gamma ray","Sound","Radio"], answer: 2 }
  ]
},
{
  id: "unit13",
  name: "Unit #13: Sound",
  questions: [
    { q: "Sound waves are:", options: ["Transverse","Longitudinal","Electromagnetic","Surface"], answer: 1 },
    { q: "The source of all sound is:", options: ["Heat","Vibration","Light","Energy"], answer: 1 },
    { q: "The speed of sound in air at 20 °C is about:", options: ["150 m/s","340 m/s","450 m/s","600 m/s"], answer: 1 },
    { q: "Which waves cannot travel in vacuum?", options: ["Sound waves","Light waves","Radio waves","X-rays"], answer: 0 },
    { q: "The unit of frequency is:", options: ["m/s","Joule","Hertz","Newton"], answer: 2 },
    { q: "Ultrasound waves have frequency:", options: ["Less than 20 Hz","Between 20 Hz – 20,000 Hz","Greater than 20,000 Hz","Equal to 20 Hz"], answer: 2 },
    { q: "Infrasound waves have frequency:", options: ["Greater than 20,000 Hz","Less than 20 Hz","20 Hz – 20 kHz","More than 200 Hz"], answer: 1 },
    { q: "Human hearing range is:", options: ["0 – 200 Hz","20 – 20,000 Hz","200 – 2000 Hz","2 – 200 Hz"], answer: 1 },
    { q: "Which property of sound relates to pitch?", options: ["Amplitude","Frequency","Velocity","Intensity"], answer: 1 },
    { q: "Which property of sound relates to loudness?", options: ["Wavelength","Amplitude","Frequency","Speed"], answer: 1 },
    { q: "Which property of sound relates to quality (timbre)?", options: ["Overtones","Amplitude","Frequency","Velocity"], answer: 0 },
    { q: "Reflection of sound produces:", options: ["Refraction","Echo","Noise","Pitch"], answer: 1 },
    { q: "For an echo to be heard distinctly, minimum distance is:", options: ["10 m","17 m","34 m","100 m"], answer: 1 },
    { q: "Refraction of sound waves is due to:", options: ["Change in temperature and density of medium","Echo","Obstacle reflection","Source vibration"], answer: 0 },
    { q: "Diffraction of sound is more prominent than light because:", options: ["Sound wavelength is smaller","Sound wavelength is larger","Sound is faster","Light bends more"], answer: 1 },
    { q: "Acoustics is the study of:", options: ["Sound","Light","Waves","Heat"], answer: 0 },
    { q: "Which instrument uses ultrasound?", options: ["Camera","Sonar","Projector","Microscope"], answer: 1 },
    { q: "Speed of sound is maximum in:", options: ["Air","Steel","Water","Vacuum"], answer: 1 },
    { q: "Noise is defined as:", options: ["Pleasant sound","Unpleasant sound","Low pitch sound","High amplitude sound"], answer: 1 },
    { q: "The ear converts sound waves into:", options: ["Heat energy","Mechanical energy","Nerve impulses","Magnetic energy"], answer: 2 },
    { q: "The unit of intensity of sound is:", options: ["Joule","Watt","Decibel","Newton"], answer: 2 },
    { q: "Which part of ear contains eardrum?", options: ["Outer ear","Middle ear","Inner ear","Cochlea"], answer: 1 },
    { q: "Which part of ear converts sound into electrical impulses?", options: ["Cochlea","Ear canal","Eardrum","Ossicles"], answer: 0 },
    { q: "Sonar is used to measure:", options: ["Speed of light","Depth of sea","Noise level","Frequency of sound"], answer: 1 },
    { q: "Which property of sound explains why two singers with same pitch sound different?", options: ["Frequency","Loudness","Quality","Speed"], answer: 2 },
    { q: "Sound cannot travel in:", options: ["Air","Water","Steel","Vacuum"], answer: 3 },
    { q: "The phenomenon used in stethoscope is:", options: ["Reflection","Refraction","Total internal reflection","Multiple reflection"], answer: 0 },
    { q: "Reverberation is:", options: ["Prolonged sound due to multiple reflections","Noise","Ultrasound","Echo"], answer: 0 },
    { q: "Sound travels fastest in:", options: ["Gases","Liquids","Solids","Vacuum"], answer: 2 },
    { q: "Which device reduces noise pollution?", options: ["Loudspeaker","Silencer","Microphone","Megaphone"], answer: 1 },
    { q: "Which wave property determines pitch of music?", options: ["Amplitude","Frequency","Speed","Wavelength"], answer: 1 },
    { q: "Infrasound is used by:", options: ["Dogs","Whales","Bats","Dolphins"], answer: 1 },
    { q: "Ultrasound is used by:", options: ["Bats","Cats","Humans","Elephants"], answer: 0 },
    { q: "Which frequency range is audible to humans?", options: ["< 20 Hz","> 20 kHz","20 Hz – 20 kHz","> 200 Hz"], answer: 2 },
    { q: "Which phenomenon makes us hear sound around a corner?", options: ["Reflection","Refraction","Diffraction","Resonance"], answer: 2 },
    { q: "The speed of sound depends on:", options: ["Frequency","Medium","Amplitude","Wavelength"], answer: 1 },
    { q: "Which property of sound remains constant in different media?", options: ["Velocity","Frequency","Wavelength","Amplitude"], answer: 1 },
    { q: "Loudness is measured in:", options: ["Watt","Decibel","Joule","Newton"], answer: 1 },
    { q: "A bat uses ultrasound for:", options: ["Sleep","Communication and navigation","Speed control","Energy storage"], answer: 1 },
    { q: "Reflection of sound is used in:", options: ["Stethoscope","Echo sounding","Sonar","All of these"], answer: 3 },
    { q: "What is the nature of sound waves?", options: ["Electromagnetic","Transverse","Longitudinal mechanical","Standing"], answer: 2 },
    { q: "Which property of sound causes echo?", options: ["Reflection","Refraction","Interference","Diffraction"], answer: 0 },
    { q: "Which part of human ear maintains balance of body?", options: ["Cochlea","Semicircular canals","Eardrum","Auditory nerve"], answer: 1 },
    { q: "The speed of sound in water is about:", options: ["340 m/s","1500 m/s","3000 m/s","5000 m/s"], answer: 1 },
    { q: "Which sound is inaudible to human ear?", options: ["15 Hz","50 Hz","500 Hz","5000 Hz"], answer: 0 },
    { q: "Which wave property changes when sound enters water from air?", options: ["Frequency","Wavelength","Amplitude","Pitch"], answer: 1 },
    { q: "Which device uses multiple reflections of sound?", options: ["Megaphone","Sound box","Horn","All"], answer: 1 },
    { q: "What is echo time if speed of sound is 340 m/s and distance of wall is 170 m?", options: ["0.5 s","1 s","2 s","3 s"], answer: 1 },
    { q: "The persistence of sound in a hall after source stops is:", options: ["Reverberation","Diffraction","Reflection","Noise"], answer: 0 },
    { q: "Which branch of physics studies sound in enclosed places?", options: ["Optics","Acoustics","Thermodynamics","Mechanics"], answer: 1 }
  ]
},
{
  id: "unit12",
  name: "Unit #12: Waves",
  questions: [
    { q: "A disturbance that transfers energy from one point to another without transfer of matter is called:", options: ["Current","Wave","Sound","Pulse"], answer: 1 },
    { q: "Waves in which particles of medium vibrate perpendicular to direction of propagation are:", options: ["Longitudinal waves","Transverse waves","Mechanical waves","Electromagnetic waves"], answer: 1 },
    { q: "Which waves can travel through vacuum?", options: ["Sound waves","Water waves","Electromagnetic waves","Mechanical waves"], answer: 2 },
    { q: "The distance between two successive crests of a wave is:", options: ["Amplitude","Frequency","Wavelength","Period"], answer: 2 },
    { q: "Which type of wave is produced in a rope when shaken up and down?", options: ["Transverse wave","Longitudinal wave","Standing wave","Electromagnetic wave"], answer: 0 },
    { q: "The number of waves passing a point per second is called:", options: ["Frequency","Velocity","Wavelength","Time period"], answer: 0 },
    { q: "Tsunamis are caused by:", options: ["Wind pressure","Earthquakes under sea","Moonlight reflection","Rainfall"], answer: 1 },
    { q: "Which property of a wave determines its loudness?", options: ["Amplitude","Frequency","Wavelength","Velocity"], answer: 0 },
    { q: "A water wave is an example of:", options: ["Longitudinal wave only","Transverse wave only","Both longitudinal and transverse","Electromagnetic wave"], answer: 2 },
    { q: "The SI unit of frequency is:", options: ["Hertz","Joule","Newton","Pascal"], answer: 0 },
    { q: "The product of wavelength and frequency gives:", options: ["Velocity","Amplitude","Period","Energy"], answer: 0 },
    { q: "Which property is common to all waves?", options: ["Carrying mass","Carrying energy","Increasing temperature","Reducing pressure"], answer: 1 },
    { q: "Waves produced in a stretched slinky by pushing it forward and backward are:", options: ["Transverse","Longitudinal","Stationary","Surface"], answer: 1 },
    { q: "Which wave does not require medium for propagation?", options: ["Sound wave","Water wave","Electromagnetic wave","Seismic wave"], answer: 2 },
    { q: "The height of a crest or depth of a trough from the mean position is:", options: ["Amplitude","Wavelength","Frequency","Period"], answer: 0 },
    { q: "When two waves meet, the phenomenon is called:", options: ["Refraction","Reflection","Interference","Diffraction"], answer: 2 },
    { q: "The time taken by one wave to pass a point is:", options: ["Frequency","Wavelength","Period","Amplitude"], answer: 2 },
    { q: "The bending of waves around an obstacle is:", options: ["Reflection","Diffraction","Interference","Refraction"], answer: 1 },
    { q: "In electromagnetic waves, the electric and magnetic fields are:", options: ["Parallel","Perpendicular to each other and wave direction","In same direction","Opposite"], answer: 1 },
    { q: "The energy of a wave depends mainly on:", options: ["Amplitude","Wavelength","Velocity","Frequency"], answer: 0 },
    { q: "What is the frequency of a wave with time period 0.01s?", options: ["10 Hz","50 Hz","100 Hz","200 Hz"], answer: 2 },
    { q: "The point of maximum disturbance in a wave is called:", options: ["Crest","Trough","Node","Antinode"], answer: 0 },
    { q: "The point of zero disturbance in a wave is:", options: ["Antinode","Node","Crest","Trough"], answer: 1 },
    { q: "Which waves are responsible for transmission of TV and radio signals?", options: ["Sound waves","Water waves","Electromagnetic waves","Surface waves"], answer: 2 },
    { q: "A sound wave in air is an example of:", options: ["Transverse wave","Longitudinal wave","Standing wave","Electromagnetic wave"], answer: 1 },
    { q: "Which type of wave causes earthquakes?", options: ["Water wave","Seismic wave","Electromagnetic wave","Transverse rope wave"], answer: 1 },
    { q: "The unit of wave velocity is:", options: ["m/s","J/s","Hz","N/m"], answer: 0 },
    { q: "A tsunami travels at very high:", options: ["Amplitude","Velocity","Frequency","Period"], answer: 1 },
    { q: "Which property is not a wave characteristic?", options: ["Wavelength","Frequency","Mass","Amplitude"], answer: 2 },
    { q: "The frequency of a wave is 50 Hz, wavelength 2 m. Speed is:", options: ["25 m/s","50 m/s","100 m/s","200 m/s"], answer: 2 },
    { q: "If two crests meet, the interference is:", options: ["Constructive","Destructive","Neutral","Negative"], answer: 0 },
    { q: "Which waves cannot be polarized?", options: ["Transverse","Longitudinal","Light","Water waves"], answer: 1 },
    { q: "A vibrating string produces:", options: ["Sound wave","Water wave","Light wave","Electromagnetic wave"], answer: 0 },
    { q: "The phenomenon that proves waves carry energy but not matter is:", options: ["Light travel in vacuum","Rope experiment","Seismic waves","Electromagnetic radiation"], answer: 1 },
    { q: "In water waves, particles move in:", options: ["Straight line","Circular path","Random path","Forward direction"], answer: 1 },
    { q: "Which wave is fastest?", options: ["Sound wave","Seismic wave","Light wave","Water wave"], answer: 2 },
    { q: "The SI unit of wavelength is:", options: ["Hz","m","s","J"], answer: 1 },
    { q: "The SI unit of amplitude is:", options: ["J","m","Hz","Pa"], answer: 1 },
    { q: "Which waves are used in X-rays?", options: ["Electromagnetic waves","Mechanical waves","Longitudinal waves","Transverse rope waves"], answer: 0 },
    { q: "Which type of wave is light?", options: ["Transverse electromagnetic","Longitudinal","Surface","Mechanical"], answer: 0 },
    { q: "The distance between two nodes in a stationary wave is:", options: ["λ","λ/2","λ/4","2λ"], answer: 1 },
    { q: "The number of vibrations in 1 second is:", options: ["Period","Frequency","Amplitude","Velocity"], answer: 1 },
    { q: "The velocity of a wave depends on:", options: ["Medium","Amplitude","Frequency","Wavelength"], answer: 0 },
    { q: "In electromagnetic waves, energy is transported by:", options: ["Particles","Vibration","Electric and magnetic fields","Air molecules"], answer: 2 },
    { q: "Which property is same for all electromagnetic waves in vacuum?", options: ["Wavelength","Frequency","Speed","Energy"], answer: 2 },
    { q: "Tsunamis are destructive because of their:", options: ["Large amplitude","High frequency","Short wavelength","High pitch"], answer: 0 },
    { q: "The time for one complete vibration is:", options: ["Period","Frequency","Amplitude","Crest"], answer: 0 },
    { q: "Which wave property is related to pitch of sound?", options: ["Amplitude","Frequency","Wavelength","Velocity"], answer: 1 },
    { q: "Which property remains constant when a wave changes medium?", options: ["Frequency","Velocity","Wavelength","Amplitude"], answer: 0 },
    { q: "Which of the following is not an electromagnetic wave?", options: ["X-ray","Gamma ray","Sound","Radio"], answer: 2 }
  ]
},
{
  id: "unit13",
  name: "Unit #13: Sound",
  questions: [
    { q: "Sound waves are:", options: ["Transverse","Longitudinal","Electromagnetic","Surface"], answer: 1 },
    { q: "The source of all sound is:", options: ["Heat","Vibration","Light","Energy"], answer: 1 },
    { q: "The speed of sound in air at 20 °C is about:", options: ["150 m/s","340 m/s","450 m/s","600 m/s"], answer: 1 },
    { q: "Which waves cannot travel in vacuum?", options: ["Sound waves","Light waves","Radio waves","X-rays"], answer: 0 },
    { q: "The unit of frequency is:", options: ["m/s","Joule","Hertz","Newton"], answer: 2 },
    { q: "Ultrasound waves have frequency:", options: ["Less than 20 Hz","Between 20 Hz – 20,000 Hz","Greater than 20,000 Hz","Equal to 20 Hz"], answer: 2 },
    { q: "Infrasound waves have frequency:", options: ["Greater than 20,000 Hz","Less than 20 Hz","20 Hz – 20 kHz","More than 200 Hz"], answer: 1 },
    { q: "Human hearing range is:", options: ["0 – 200 Hz","20 – 20,000 Hz","200 – 2000 Hz","2 – 200 Hz"], answer: 1 },
    { q: "Which property of sound relates to pitch?", options: ["Amplitude","Frequency","Velocity","Intensity"], answer: 1 },
    { q: "Which property of sound relates to loudness?", options: ["Wavelength","Amplitude","Frequency","Speed"], answer: 1 },
    { q: "Which property of sound relates to quality (timbre)?", options: ["Overtones","Amplitude","Frequency","Velocity"], answer: 0 },
    { q: "Reflection of sound produces:", options: ["Refraction","Echo","Noise","Pitch"], answer: 1 },
    { q: "For an echo to be heard distinctly, minimum distance is:", options: ["10 m","17 m","34 m","100 m"], answer: 1 },
    { q: "Refraction of sound waves is due to:", options: ["Change in temperature and density of medium","Echo","Obstacle reflection","Source vibration"], answer: 0 },
    { q: "Diffraction of sound is more prominent than light because:", options: ["Sound wavelength is smaller","Sound wavelength is larger","Sound is faster","Light bends more"], answer: 1 },
    { q: "Acoustics is the study of:", options: ["Sound","Light","Waves","Heat"], answer: 0 },
    { q: "Which instrument uses ultrasound?", options: ["Camera","Sonar","Projector","Microscope"], answer: 1 },
    { q: "Speed of sound is maximum in:", options: ["Air","Steel","Water","Vacuum"], answer: 1 },
    { q: "Noise is defined as:", options: ["Pleasant sound","Unpleasant sound","Low pitch sound","High amplitude sound"], answer: 1 },
    { q: "The ear converts sound waves into:", options: ["Heat energy","Mechanical energy","Nerve impulses","Magnetic energy"], answer: 2 },
    { q: "The unit of intensity of sound is:", options: ["Joule","Watt","Decibel","Newton"], answer: 2 },
    { q: "Which part of ear contains eardrum?", options: ["Outer ear","Middle ear","Inner ear","Cochlea"], answer: 1 },
    { q: "Which part of ear converts sound into electrical impulses?", options: ["Cochlea","Ear canal","Eardrum","Ossicles"], answer: 0 },
    { q: "Sonar is used to measure:", options: ["Speed of light","Depth of sea","Noise level","Frequency of sound"], answer: 1 },
    { q: "Which property of sound explains why two singers with same pitch sound different?", options: ["Frequency","Loudness","Quality","Speed"], answer: 2 },
    { q: "Sound cannot travel in:", options: ["Air","Water","Steel","Vacuum"], answer: 3 },
    { q: "The phenomenon used in stethoscope is:", options: ["Reflection","Refraction","Total internal reflection","Multiple reflection"], answer: 0 },
    { q: "Reverberation is:", options: ["Prolonged sound due to multiple reflections","Noise","Ultrasound","Echo"], answer: 0 },
    { q: "Sound travels fastest in:", options: ["Gases","Liquids","Solids","Vacuum"], answer: 2 },
    { q: "Which device reduces noise pollution?", options: ["Loudspeaker","Silencer","Microphone","Megaphone"], answer: 1 },
    { q: "Which wave property determines pitch of music?", options: ["Amplitude","Frequency","Speed","Wavelength"], answer: 1 },
    { q: "Infrasound is used by:", options: ["Dogs","Whales","Bats","Dolphins"], answer: 1 },
    { q: "Ultrasound is used by:", options: ["Bats","Cats","Humans","Elephants"], answer: 0 },
    { q: "Which frequency range is audible to humans?", options: ["< 20 Hz","> 20 kHz","20 Hz – 20 kHz","> 200 Hz"], answer: 2 },
    { q: "Which phenomenon makes us hear sound around a corner?", options: ["Reflection","Refraction","Diffraction","Resonance"], answer: 2 },
    { q: "The speed of sound depends on:", options: ["Frequency","Medium","Amplitude","Wavelength"], answer: 1 },
    { q: "Which property of sound remains constant in different media?", options: ["Velocity","Frequency","Wavelength","Amplitude"], answer: 1 },
    { q: "Loudness is measured in:", options: ["Watt","Decibel","Joule","Newton"], answer: 1 },
    { q: "A bat uses ultrasound for:", options: ["Sleep","Communication and navigation","Speed control","Energy storage"], answer: 1 },
    { q: "Reflection of sound is used in:", options: ["Stethoscope","Echo sounding","Sonar","All of these"], answer: 3 },
    { q: "What is the nature of sound waves?", options: ["Electromagnetic","Transverse","Longitudinal mechanical","Standing"], answer: 2 },
    { q: "Which property of sound causes echo?", options: ["Reflection","Refraction","Interference","Diffraction"], answer: 0 },
    { q: "Which part of human ear maintains balance of body?", options: ["Cochlea","Semicircular canals","Eardrum","Auditory nerve"], answer: 1 },
    { q: "The speed of sound in water is about:", options: ["340 m/s","1500 m/s","3000 m/s","5000 m/s"], answer: 1 },
    { q: "Which sound is inaudible to human ear?", options: ["15 Hz","50 Hz","500 Hz","5000 Hz"], answer: 0 },
    { q: "Which wave property changes when sound enters water from air?", options: ["Frequency","Wavelength","Amplitude","Pitch"], answer: 1 },
    { q: "Which device uses multiple reflections of sound?", options: ["Megaphone","Sound box","Horn","All"], answer: 1 },
    { q: "What is echo time if speed of sound is 340 m/s and distance of wall is 170 m?", options: ["0.5 s","1 s","2 s","3 s"], answer: 1 },
    { q: "The persistence of sound in a hall after source stops is:", options: ["Reverberation","Diffraction","Reflection","Noise"], answer: 0 },
    { q: "Which branch of physics studies sound in enclosed places?", options: ["Optics","Acoustics","Thermodynamics","Mechanics"], answer: 1 }
  ]
},
{
  id: "unit14",
  name: "Unit #14: Optics",
  questions: [
    { q: "Light travels in:", options: ["Curved lines","Straight lines","Zig-zag path","Spiral"], answer: 1 },
    { q: "The incident ray, reflected ray and normal lie in:", options: ["Different planes","Same plane","Random directions","No relation"], answer: 1 },
    { q: "Which law states that angle of incidence = angle of reflection?", options: ["Snell’s law","Law of reflection","Newton’s law","Law of refraction"], answer: 1 },
    { q: "Which type of reflection occurs from smooth surface?", options: ["Diffused","Regular","Random","Scattered"], answer: 1 },
    { q: "Refraction occurs when light:", options: ["Bends while changing medium","Reflects back","Travels in vacuum","Diffuses"], answer: 0 },
    { q: "The ratio of speed of light in vacuum to that in medium is called:", options: ["Frequency","Wavelength","Refractive index","Velocity"], answer: 2 },
    { q: "Which law describes refraction of light?", options: ["Snell’s law","Newton’s law","Pascal’s law","Boyle’s law"], answer: 0 },
    { q: "Which phenomenon explains why a stick appears bent in water?", options: ["Reflection","Refraction","Diffraction","Dispersion"], answer: 1 },
    { q: "Critical angle is angle of incidence for which angle of refraction is:", options: ["0°","45°","90°","180°"], answer: 2 },
    { q: "Total internal reflection occurs when:", options: ["Light travels from rarer to denser medium","Light travels from denser to rarer medium","Angle of incidence < critical angle","None"], answer: 1 },
    { q: "Optical fibres work on principle of:", options: ["Refraction","Total internal reflection","Diffraction","Reflection"], answer: 1 },
    { q: "Principal focus of a convex lens is:", options: ["Point at infinity","Point where parallel rays converge","Point inside the lens","Centre of curvature"], answer: 1 },
    { q: "Which lens is also called converging lens?", options: ["Concave lens","Convex lens","Plano lens","Cylindrical lens"], answer: 1 },
    { q: "A concave lens always forms:", options: ["Real, inverted image","Virtual, erect image","Enlarged real image","None"], answer: 1 },
    { q: "The ratio of image height to object height is:", options: ["Focal length","Magnification","Radius of curvature","Refractive index"], answer: 1 },
    { q: "Which image is formed on screen?", options: ["Real image","Virtual image","Both","None"], answer: 0 },
    { q: "A magnifying glass is:", options: ["Convex lens","Concave lens","Prism","Plane mirror"], answer: 0 },
    { q: "Which device forms image on photographic film?", options: ["Camera","Projector","Both","None"], answer: 0 },
    { q: "Which spectrum is visible to human eye?", options: ["Infrared","Visible light","Ultraviolet","X-rays"], answer: 1 },
    { q: "Short-sightedness is corrected by:", options: ["Convex lens","Concave lens","Cylindrical lens","Prism"], answer: 1 },
    { q: "Long-sightedness (Hyperopia) is corrected by:", options: ["Concave lens","Convex lens","Cylindrical lens","Prism"], answer: 1 },
    { q: "The focal length of a lens is measured from:", options: ["Optical centre to principal focus","Centre of curvature to principal axis","Object to image","Lens edge to focus"], answer: 0 },
    { q: "The centre of curvature of a spherical mirror or lens is:", options: ["The point where parallel rays meet","The center of the sphere of which the surface is a part","The optical centre","The principal focus"], answer: 1 },
    { q: "In a thin convex lens, parallel rays of light on the principal axis:", options: ["Diverge as if from a focal point","Converge to the principal focus on the other side","Are absorbed by the lens","Become circular waves"], answer: 1 },
    { q: "A virtual image is one that:", options: ["Can be formed on a screen","Cannot be formed on a screen and appears behind/within the optical device","Is always inverted","Has greater energy than the object"], answer: 1 },
    { q: "Linear magnification (m) is defined as:", options: ["Image height × Object height","Image height / Object height","Object distance / Image distance","Focal length / object height"], answer: 1 },
    { q: "A camera lens primarily forms a:", options: ["Virtual, erect image only","Real, inverted image on the film or sensor","No image — it records heat","Standing wave"], answer: 1 },
    { q: "A projector forms an image that is:", options: ["Virtual and erect","Real and enlarged on a screen","Virtual and smaller","Invisible to the eye"], answer: 1 },
    { q: "Dispersion of white light by a triangular glass prism results in:", options: ["A single colour transmitted only","Separation into constituent colours (spectrum) due to different refractive indices","Complete absorption of light","Reflection without refraction"], answer: 1 },
    { q: "Visible spectrum is the portion of electromagnetic spectrum with wavelengths approximately between:", options: ["400 nm – 700 nm","1 mm – 10 mm","10 nm – 100 nm","1 m – 10 m"], answer: 0 },
    { q: "The refractive index of a medium is less than 1 when light travels:", options: ["From faster medium to slower medium","From vacuum to medium with higher speed than vacuum (not physically possible)","Always less than 1 for glass","Refractive index of vacuum is 0"], answer: 1 },
    { q: "Snell’s law relates:", options: ["Angles of incidence and reflection","Angle of incidence and angle of refraction using refractive indices","Wavelength and frequency only","Speed and amplitude"], answer: 1 },
    { q: "For total internal reflection to occur, light must travel from:", options: ["Rarer to denser medium and incidence angle > critical angle","Denser to rarer medium and incidence angle > critical angle","Any direction at angle 0°","Vacuum to any medium"], answer: 1 },
    { q: "Which of these is essential for an optical-fibre communication link?", options: ["Total internal reflection inside the fibre core","Large divergence of light from core to cladding","Use of concave lenses only","Constant air gaps along the fibre"], answer: 0 },
    { q: "An experiment to study refraction of light commonly uses:", options: ["A glass block, ray box, and pins to trace incident/refracted rays","A voltmeter and ammeter","A prism only, with no light source","A microphone and speaker"], answer: 0 },
    { q: "The principal axis of a lens is:", options: ["A line passing through optical centre and centres of curvature (for spherical surfaces)","The line at infinity","Perpendicular to the lens surface at its rim","The axis of maximum magnification only"], answer: 0 },
    { q: "Which lens always produces a diminished virtual image for any real object placed in front of it?", options: ["Convex lens when object is beyond 2F","Concave lens (diverging lens)","Convex lens at F","Plano-convex lens always"], answer: 1 },
    { q: "The power (P) of a lens in dioptres is:", options: ["1 / focal length (in metres)","Focal length × 100","Image height / object height","Wavelength × frequency"], answer: 0 },
    { q: "A real image is:", options: ["Formed only by concave mirrors and convex lenses and can be projected on screen","Always virtual and cannot be caught on screen","Formed without light rays converging","Only seen when eyes are closed"], answer: 0 },
    { q: "Chromatic aberration in lenses arises because:", options: ["Lenses do not refract light","Different colours (wavelengths) refract by different amounts and focus at different points","The lens surface is cracked","Light intensity is too low"], answer: 1 },
    { q: "Human eye perceives colour because:", options: ["Different wavelengths stimulate different types of photoreceptor cells (cones) in retina","Only the lens produces colours","Colours are generated in the iris only","Colour is a property of the pupil"], answer: 0 },
    { q: "The eye’s accommodation is achieved by:", options: ["Changing the curvature of the lens using ciliary muscles","Moving the eyeball only","Changing pupil size to change focal length drastically","Switching between convex and concave lenses inside eye"], answer: 0 },
    { q: "Long-sightedness (hyperopia) is corrected by:", options: ["Concave lens","Convex lens","Cylindrical lens only","No correction required"], answer: 1 },
    { q: "Gravitational lensing is an astrophysical effect where:", options: ["A massive object bends light from background sources, acting like a lens","Sound waves are focused by gravity","Gravity produces coloured images by refraction in space","It bends light via atmospheric refraction only"], answer: 0 },
    { q: "Optical centres of a thin lens is:", options: ["The point through which light passes without deviation (for ideal thin lens)","The focal point","The centre of curvature","Always at one focal length from lens"], answer: 0 },
    { q: "In the thin lens formula 1/f = 1/v + 1/u, u and v represent:", options: ["Speeds of light in two media","Object distance (u) and image distance (v) from the lens","Wavelengths in mediums 1 and 2","Voltages across a lens"], answer: 1 },
    { q: "Acoustic lensing is used to:", options: ["Focus sound waves using shaped materials/plates to improve imaging or directionality","Create rainbows with sound","Convert sound into light only","Produce gravitational waves"], answer: 0 },
    { q: "A diverging lens with focal length 20 cm has power:", options: ["+5 dioptres","−5 dioptres","+0.05 dioptres","+20 dioptres"], answer: 1 },
    { q: "An object placed at 2F (twice focal length) of a convex lens forms an image:", options: ["At 2F on the other side, same size and inverted","At F, magnified and erect","At infinity, parallel rays","Closer than F, virtual and erect"], answer: 0 },
    { q: "Which is an application of total internal reflection?", options: ["Simple magnifying glass only","Optical fibres for telecommunication and endoscopy","Concave mirrors in torches","Diffraction gratings"], answer: 1 }
  ]
},
{
  id: "unit15",
  name: "Unit #15: Electrostatics",
  questions: [
    { q: "Electric charge exists in discrete amounts because:", options: ["Charges are continuous","Charges are quantized","Charges cannot move","Charges cancel each other"], answer: 1 },
    { q: "Like charges _______ and unlike charges _______.", options: ["attract, repel","repel, attract","never interact, always attract","always neutralize"], answer: 1 },
    { q: "The SI unit of electric charge is:", options: ["Volt","Coulomb","Ampere","Ohm"], answer: 1 },
    { q: "Which subatomic particle carries negative charge?", options: ["Proton","Neutron","Electron","Positron"], answer: 2 },
    { q: "Coulomb’s law gives the force between two point charges as proportional to:", options: ["The product of charges and inversely proportional to distance","The product of charges and inversely to square of distance","Sum of charges and directly proportional to distance","Difference of charges"], answer: 1 },
    { q: "If one charge is doubled and distance is halved, the force becomes:", options: ["Same","Double","Four times","Eight times"], answer: 3 },
    { q: "A conductor allows charge to move because it has:", options: ["Free electrons","No electrons","Only protons","Fixed charges"], answer: 0 },
    { q: "In electrostatic induction, a conductor is charged by:", options: ["Contact only","Bringing a charged body near without touching","Rubbing","Heating"], answer: 1 },
    { q: "Which of these is an insulator?", options: ["Copper","Aluminum","Rubber","Silver"], answer: 2 },
    { q: "When a positive charged rod is brought near neutral conductor, the side near rod becomes:", options: ["Positive","Negative","Neutral","Same as rod"], answer: 1 },
    { q: "The force between two 1 C charges kept 1 m apart in vacuum is ~9 × 10⁹ N. This comes from:", options: ["Ohm’s law","Coulomb’s law","Faraday’s law","Gauss’s law"], answer: 1 },
    { q: "When a conductor is given excess charge, the charge resides:", options: ["In the interior","On its surface","Uniformly throughout","Concentrated at center"], answer: 1 },
    { q: "Electrostatic shielding is achieved by:", options: ["Insulators","Conductors","Semiconductors","Vacuum"], answer: 1 },
    { q: "Electric field lines originate from ______ and terminate on ______.", options: ["Negative charges, positive charges","Positive charges, negative charges","Both ends on positive","Both ends on negative"], answer: 1 },
    { q: "The magnitude of electric field due to point charge Q at distance r is:", options: ["F / Q","Q / (4πε₀ r²)","kQ / r²","k / Q"], answer: 2 },
    { q: "Equipotential surfaces are:", options: ["Surfaces with same potential difference","Surfaces at equal potential","Surfaces with no potential","Always spherical"], answer: 1 },
    { q: "Work done in moving a charge along an equipotential surface is:", options: ["Maximum","Zero","Depends on path","Infinite"], answer: 1 },
    { q: "A parallel plate capacitor stores charge because of:", options: ["Conductors only","Electric field between plates","Magnetic field","Radiation"], answer: 1 },
    { q: "The unit of electric potential (voltage) is:", options: ["Coulomb","Joule","Volt","Watt"], answer: 2 },
    { q: "A negative charge moved in direction of the electric field will:", options: ["Gain potential energy","Lose potential energy","No change","Gain kinetic energy"], answer: 0 },
    { q: "The work done to move 1 C of charge through 1 volt is:", options: ["1 J","1 W","1 N","1 A"], answer: 0 },
    { q: "Which of the following is a vector quantity?", options: ["Electric potential","Electric field","Voltage","Capacitance"], answer: 1 },
    { q: "The electric field inside a hollow conducting shell is:", options: ["Zero","Uniform","Varies with r","Infinite"], answer: 0 },
    { q: "The principle of superposition applies to:", options: ["Forces only","Potentials only","Both forces and potentials","Neither"], answer: 2 },
    { q: "Two positive charges placed near each other: the force on each is:", options: ["Same direction","Opposite direction equal in magnitude","Zero","Different magnitude"], answer: 1 },
    { q: "If the separation between two charges doubles, force becomes:", options: ["Halved","One quarter","Twice","Unchanged"], answer: 1 },
    { q: "A charged pith ball is suspended near another charged pith ball and it repels – the balls carry:", options: ["Opposite charges","Same sign of charge","One neutral, one charged","Both neutral"], answer: 1 },
    { q: "A test charge placed at a point in field: potential is 5 V, if moved without work, the potential energy change is:", options: ["5 J per coulomb","5 J total","Zero","Infinite"], answer: 2 },
    { q: "A point on earth is considered as having potential:", options: ["Infinity","Zero","One volt","Undefined"], answer: 1 },
    { q: "When a conductor is grounded, excess charge:", options: ["Moves to ground","Remains","Moves inside","Reverses sign"], answer: 0 },
    { q: "Which material is used as dielectric in capacitors?", options: ["Metal","Vacuum or insulator","Conductor","Semimetal"], answer: 1 },
    { q: "The capacitance of a parallel plate capacitor depends on:", options: ["Plate area, separation, dielectric constant","Charge only","Material only","Voltage only"], answer: 0 },
    { q: "The electric field between two oppositely charged plates is:", options: ["Uniform (neglecting edge effects)","Zero","Varies linearly","Inversely with distance"], answer: 0 },
    { q: "The unit of capacitance is:", options: ["Farad","Coulomb","Ohm","Volt"], answer: 0 },
    { q: "When the distance between capacitor plates increases, capacitance:", options: ["Increases","Decreases","Remains same","Doubles"], answer: 1 },
    { q: "Dielectric in a capacitor:", options: ["Reduces capacitance","Prevents breakdown and increases capacitance","Converts to conductor","Has no effect"], answer: 1 },
    { q: "When dielectric is inserted while disconnected charge, the voltage:", options: ["Decreases","Increases","Remains same","Becomes zero"], answer: 0 },
    { q: "The electric potential energy stored in a capacitor is:", options: ["½ CV²","CV²","C / V","V / C"], answer: 0 },
    { q: "The electric field inside a dielectric is:", options: ["Greater than in vacuum","Less than in vacuum","Same as vacuum","Zero"], answer: 1 },
    { q: "Which phenomenon charges a comb by rubbing?", options: ["Induction","Conduction","Friction (triboelectric effect)","Polarization only"], answer: 2 },
    { q: "The direction of electric field is:", options: ["From negative to positive","From positive to negative","Random","Along equipotential surfaces"], answer: 1 },
    { q: "Potential difference is work done per unit charge:", options: ["True","False","Only for negative charges","Depends on medium"], answer: 0 },
    { q: "The inside of an uncharged hollow conductor placed in external field has:", options: ["Zero field","Uniform field","Varying field","Infinite field"], answer: 0 },
    { q: "Two capacitors in series: equivalent capacitance is:", options: ["Sum","Reciprocal of sum of reciprocals","Difference","Product"], answer: 1 },
    { q: "Two capacitors in parallel: equivalent capacitance is:", options: ["Sum","Difference","Product","Reciprocal of sum"], answer: 0 },
    { q: "If you cut a conductor in half, its resistance:", options: ["Double","Halve","Same","Four times"], answer: 1 },
    { q: "Which instrument is used to detect static electric charge?", options: ["Ammeter","Electroscope","Voltmeter","Galvanometer"], answer: 1 },
    { q: "A Van de Graaff generator produces:", options: ["High current","High static potential","Magnetic field","Heat"], answer: 1 },
    { q: "The charge on a body always resides on:", options: ["Edges and sharp points more densely","Uniform distribution","Inside","Center"], answer: 0 },
    { q: "If you bring a positively charged rod near a neutral object and then remove it, the object becomes:", options: ["Positively charged","Negatively charged","Neutral again","Has alternating charge"], answer: 2 }
  ]
},
{
  id: "unit16",
  name: "Unit #16: Current Electricity",
  questions: [
    { q: "Electric current is:", options: ["Flow of protons","Rate of flow of electric charge","Flow of neutrons","Static charge"], answer: 1 },
    { q: "The SI unit of current is:", options: ["Volt","Ampere","Ohm","Coulomb"], answer: 1 },
    { q: "Conventional current is defined as flow of positive charges from:", options: ["Negative to positive","Positive to negative","Neither","Depends on metal"], answer: 1 },
    { q: "In metallic conductors, electric current is due to:", options: ["Electrons moving","Protons moving","Neutrons moving","Ions moving"], answer: 0 },
    { q: "Potential difference (voltage) is:", options: ["Work done per unit charge to move charge between two points","Total charge divided by time","Current × resistance","Inverse of resistance"], answer: 0 },
    { q: "The SI unit of potential difference is:", options: ["Ampere","Coulomb","Volt","Ohm"], answer: 2 },
    { q: "Ohm’s law states:", options: ["V ∝ I if resistance constant","I ∝ R","V ∝ R","V ∝ 1/R"], answer: 0 },
    { q: "A device with constant resistance obeys:", options: ["Non-ohmic behavior","Ohmic behavior","Varies with time","None"], answer: 1 },
    { q: "The resistance (R) is given by:", options: ["R = V / I","R = I / V","R = VI","R = V + I"], answer: 0 },
    { q: "The unit of resistance is:", options: ["Ohm","Volt","Ampere","Coulomb"], answer: 0 },
    { q: "Resistivity (ρ) depends on:", options: ["Material and temperature","Size only","Current only","Voltage"], answer: 0 },
    { q: "If you double length of wire, its resistance:", options: ["Doubles","Halves","Remains same","Quadruples"], answer: 0 },
    { q: "If you double cross-sectional area of wire, resistance:", options: ["Doubles","Halves","Same","Four times"], answer: 1 },
    { q: "Temperature coefficient of resistance is:", options: ["Negative for all materials","Positive for conductors","Zero for insulators","Variable"], answer: 1 },
    { q: "Which of these is non-ohmic device?", options: ["Metallic resistor","Filament lamp","Constant resistor","Wire"], answer: 1 },
    { q: "When resistors are in series, the equivalent resistance is:", options: ["Sum","Difference","Reciprocal sum","Product"], answer: 0 },
    { q: "When resistors are in parallel, 1/Req =", options: ["Sum of resistances","Sum of reciprocals","Reciprocal of sum","Difference"], answer: 1 },
    { q: "The current through resistors in series:", options: ["Same for all","Different","Zero in some","Depends"], answer: 0 },
    { q: "The potential difference across each resistor in series:", options: ["Same","Depends on resistance","Zero","Infinite"], answer: 1 },
    { q: "The current through resistors in parallel:", options: ["Same","Divides among branches","Zero","Depends"], answer: 1 },
    { q: "The potential difference across each resistor in parallel:", options: ["Same","Different","Zero","Sum"], answer: 0 },
    { q: "Electrical work (energy) is given by:", options: ["W = V / I","W = V I t","W = I / V","W = I² / R"], answer: 1 },
    { q: "Electric power is:", options: ["P = VI","P = V / I","P = I² / R only","P = V + I"], answer: 0 },
    { q: "Which of these is alternate form of power?", options: ["P = I² R","P = V² / R","Both (a) and (b)","None"], answer: 2 },
    { q: "A 10 Ω resistor through which 2 A flows, power dissipated is:", options: ["40 W","20 W","10 W","80 W"], answer: 0 },
    { q: "A battery providing 12 V is connected to a 6 Ω resistor, current is:", options: ["2 A","0.5 A","12 A","72 A"], answer: 0 },
    { q: "A coulomb is 1 A flowing for:", options: ["1 second","1 minute","1 hour","1 day"], answer: 0 },
    { q: "In direct current (DC), current flows:", options: ["Alternating direction","One direction","No flow","Random"], answer: 1 },
    { q: "In alternating current (AC), current:", options: ["Changes direction periodically","Is unidirectional","Zero always","Same as DC"], answer: 0 },
    { q: "Why household appliances are connected in parallel?", options: ["So same current flows through all","So same voltage across all","To reduce total current","To increase resistance"], answer: 1 },
    { q: "If one appliance fails, others in parallel:", options: ["Also fail","Still work","All stop","Get more current"], answer: 1 },
    { q: "Fuse in circuit protects by:", options: ["Increasing resistance","Breaking circuit when current too high","Reducing voltage","Maintaining constant current"], answer: 1 },
    { q: "A circuit breaker uses:", options: ["Thermal effect","Magnetic force or thermal effect","Chemical reaction","Radiation"], answer: 1 },
    { q: "Earth wire in home wiring provides:", options: ["Live current","Neutral path","Safety path for leakage current","Extra current"], answer: 2 },
    { q: "The efficiency of an electrical device is ratio of:", options: ["Input energy / output energy","Output / input","Current / voltage","Voltage / current"], answer: 1 },
    { q: "Heating effect in resistor is given by:", options: ["Q = I² R t (Joule’s law)","Q = V I t","Q = V² / R t","All equivalent forms"], answer: 3 },
    { q: "In a series circuit, adding more resistors:", options: ["Decreases total resistance","Increases total resistance","Leaves resistance same","Changes type"], answer: 1 },
    { q: "In a parallel circuit, adding branch:", options: ["Increases total resistance","Decreases total resistance","Leaves same","Increases current only"], answer: 1 },
    { q: "Which device converts chemical energy into electrical?", options: ["Resistor","Battery (cell)","Lamp","Switch"], answer: 1 },
    { q: "The internal resistance of a battery causes terminal voltage to be:", options: ["Greater than emf","Less than emf when load current flows","Equal always","Zero"], answer: 1 },
    { q: "Terminal voltage = emf − I r, here r =", options: ["External resistance","Internal resistance","Total resistance","Load"], answer: 1 },
    { q: "The current through ideal voltmeter is:", options: ["Large","Zero (very small)","Equal to ammeter","Same as circuit current"], answer: 1 },
    { q: "The current through ideal ammeter is:", options: ["Zero","Very large","Same as circuit current (very low internal resistance)","Depends on voltage"], answer: 2 },
    { q: "Which of these has lowest resistance?", options: ["Copper wire","Insulating rubber","Plastic","Air gap"], answer: 0 },
    { q: "Which has higher resistivity?", options: ["Metals","Insulators","Semiconductors","All equal"], answer: 1 },
    { q: "A 12 V battery supplies 3 A for 2 minutes. Energy consumed =", options: ["4320 J","720 J","7200 J","1440 J"], answer: 0 },
    { q: "If current is zero, charge flow is:", options: ["Zero","Infinite","Depends on voltage","Constant"], answer: 0 },
    { q: "Which device measures resistance?", options: ["Voltmeter","Ammeter","Ohmmeter","Galvanometer"], answer: 2 },
    { q: "Which parameter remains same in series circuit?", options: ["Current","Voltage drop across each","Resistance","Power"], answer: 0 },
    { q: "Which parameter remains same across branches in a parallel circuit?", options: ["Current","Voltage","Resistance","Power"], answer: 1 }
  ]
}
];

/* App state */
let state = {
  chapter: null,
  index: 0,
  answers: [],
  waitForFeedback: false
};

document.addEventListener("DOMContentLoaded", () => {
  renderChapters();
  setupHomeButton();
  setupRetry();
});

/* RENDER CHAPTERS */
function renderChapters(){
  const container = document.getElementById("chapters");
  container.innerHTML = "";
  QUIZ_DATA.forEach(ch => {
    const card = document.createElement("div");
    card.className = "chapter-card card";
    card.innerHTML = `
      <div class="name">${ch.name}</div>
      <div class="count">${ch.questions.length} MCQs</div>
    `;
    card.addEventListener("click", () => startQuiz(ch.id));
    container.appendChild(card);
  });
}

/* START QUIZ */
function startQuiz(chapterId){
  state.chapter = QUIZ_DATA.find(c => c.id === chapterId);
  state.index = 0;
  state.answers = new Array(state.chapter.questions.length).fill(null);
  state.waitForFeedback = false;

  toggleView("quizView");
  document.getElementById("chapterTitle").textContent = state.chapter.name;
  renderQuestion();
  updateProgress();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* RENDER CURRENT QUESTION */
function renderQuestion(){
  const qObj = state.chapter.questions[state.index];
  document.getElementById("questionText").textContent = `Q${state.index+1}. ${qObj.q}`;
  const optionsList = document.getElementById("optionsList");
  optionsList.innerHTML = "";

  qObj.options.forEach((opt, i) => {
    const li = document.createElement("li");
    li.tabIndex = 0;
    li.className = state.answers[state.index] === i ? "selected" : "";
    li.dataset.index = i;
    li.innerHTML = `
      <div class="option-label">${opt}</div>
      <div class="option-tag">${String.fromCharCode(65+i)}</div>
      <div class="feedback" style="display:none"></div>
    `;
    li.addEventListener("click", () => selectOption(i));
    optionsList.appendChild(li);
  });

  const nextBtn = document.getElementById("nextBtn");
  nextBtn.disabled = state.answers[state.index] === null || state.waitForFeedback;
  nextBtn.onclick = handleNext;
}

/* SELECT OPTION (selection only — purple highlight before Next) */
function selectOption(chosenIndex){
  if(state.waitForFeedback) return;
  state.answers[state.index] = chosenIndex;
  const lis = Array.from(document.getElementById("optionsList").children);
  lis.forEach((li, idx) => {
    li.classList.toggle("selected", idx === chosenIndex);
  });
  document.getElementById("nextBtn").disabled = false;
}

/* HANDLE NEXT — show color feedback, then move forward or show results */
function handleNext(){
  if(state.waitForFeedback) return;

  const qObj = state.chapter.questions[state.index];
  const chosen = state.answers[state.index];
  const correct = qObj.answer;

  const lis = Array.from(document.getElementById("optionsList").children);
  lis.forEach((li, idx) => {
    const fb = li.querySelector(".feedback");
    fb.style.display = "none";
    li.classList.remove("correct-option", "wrong-option");
    if(idx === correct){
      li.classList.add("correct-option");
      fb.innerHTML = "✓";
      fb.style.display = "flex";
    }
    if(chosen !== null && idx === chosen && chosen !== correct){
      li.classList.add("wrong-option");
      fb.innerHTML = "✕";
      fb.style.display = "flex";
    }
  });

  state.waitForFeedback = true;
  document.getElementById("nextBtn").disabled = true;

  setTimeout(() => {
    state.waitForFeedback = false;
    if(state.index < state.chapter.questions.length - 1){
      state.index++;
      renderQuestion();
      updateProgress();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      showResults();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, 900);
}

/* Update progress */
function updateProgress(){
  const text = `${state.index + 1} / ${state.chapter.questions.length}`;
  document.getElementById("progressText").textContent = text;
  document.getElementById("nextBtn").disabled = state.answers[state.index] === null || state.waitForFeedback;
}

/* SHOW RESULTS (render all) */
function showResults(){
  toggleView("resultsView");

  const total = state.chapter.questions.length;
  let correctCount = 0;
  const details = document.getElementById("detailedResults");
  details.innerHTML = "";

  state.chapter.questions.forEach((qObj, idx) => {
    const userAns = state.answers[idx];
    const isCorrect = userAns === qObj.answer;
    if(isCorrect) correctCount++;

    const item = document.createElement("div");
    item.className = "result-item";

    const qDiv = document.createElement("div");
    qDiv.className = "q";
    qDiv.textContent = `Q${idx+1}. ${qObj.q}`;
    item.appendChild(qDiv);

    const optsWrap = document.createElement("div");
    optsWrap.className = "opts";
    qObj.options.forEach((opt, oi) => {
      const optLine = document.createElement("div");
      optLine.className = "result-option";
      const label = document.createElement("div");
      label.textContent = `${String.fromCharCode(65+oi)}. ${opt}`;
      const mark = document.createElement("div");
      mark.style.fontWeight = "700";
      mark.style.fontSize = "13px";

      if(oi === qObj.answer){
        optLine.classList.add("correct");
        mark.textContent = "Answer";
      }
      if(userAns !== null && oi === userAns && oi !== qObj.answer){
        optLine.classList.add("user-wrong");
        mark.textContent = "Your choice";
      }
      if(userAns !== null && oi === userAns && oi === qObj.answer){
        optLine.classList.add("correct");
        mark.textContent = "Your choice";
      }

      optLine.appendChild(label);
      optLine.appendChild(mark);
      optsWrap.appendChild(optLine);
    });

    item.appendChild(optsWrap);

    const meta = document.createElement("div");
    meta.className = "result-meta";
    meta.textContent = `Selected: ${userAns === null ? "No answer" : String.fromCharCode(65 + userAns)}  •  ${isCorrect ? "Correct" : "Incorrect"}`;
    item.appendChild(meta);

    details.appendChild(item);
  });

  document.getElementById("finalScore").textContent = `Total Marks: ${correctCount} / ${total}`;

  document.getElementById("downloadBtn").onclick = () => downloadResultsAsPdfMulti();
}

/* Create multiple JPG pages (each containing 5 MCQs) and save PDF with them */
async function downloadResultsAsPdfMulti(){
  // Build temporary containers for chunks of 5 questions
  const questions = state.chapter.questions;
  const answers = state.answers;
  const chunkSize = 5;
  const chunks = [];
  for(let i = 0; i < questions.length; i += chunkSize){
    chunks.push({ start: i, end: Math.min(i + chunkSize, questions.length) });
  }

  // create a hidden wrapper for rendered snapshot blocks
  const tempWrapper = document.createElement("div");
  tempWrapper.style.position = "fixed";
  tempWrapper.style.left = "-9999px";
  tempWrapper.style.top = "0";
  tempWrapper.style.width = "1200px"; // larger width for better resolution
  tempWrapper.style.zIndex = "-9999";
  document.body.appendChild(tempWrapper);

  const images = [];

  for(const chunk of chunks){
    // Create block
    const block = document.createElement("section");
    block.style.width = "1200px";
    block.style.padding = "28px";
    block.style.background = "linear-gradient(180deg, rgba(11,12,15,1), rgba(18,19,22,1))";
    block.style.color = "white";
    block.style.borderRadius = "12px";
    block.style.boxSizing = "border-box";
    block.style.fontFamily = "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial";
    block.style.border = "1px solid rgba(255,255,255,0.03)";

    // Header
    const header = document.createElement("div");
    header.style.display = "flex";
    header.style.justifyContent = "space-between";
    header.style.alignItems = "center";
    header.style.marginBottom = "14px";
    header.innerHTML = `<div style="font-weight:900;font-size:20px">${state.chapter.name}</div><div style="font-weight:800;font-size:16px">Questions ${chunk.start+1} - ${chunk.end}</div>`;
    block.appendChild(header);

    // questions
    for(let qIndex = chunk.start; qIndex < chunk.end; qIndex++){
      const qObj = questions[qIndex];
      const userAns = answers[qIndex];

      const qDiv = document.createElement("div");
      qDiv.style.marginBottom = "10px";
      qDiv.innerHTML = `<div style="font-weight:800;margin-bottom:6px">Q${qIndex+1}. ${qObj.q}</div>`;
      block.appendChild(qDiv);

      const ul = document.createElement("div");
      ul.style.display = "flex";
      ul.style.flexDirection = "column";
      ul.style.gap = "8px";
      qObj.options.forEach((opt, oi) => {
        const row = document.createElement("div");
        row.style.display = "flex";
        row.style.justifyContent = "space-between";
        row.style.alignItems = "center";
        row.style.padding = "10px";
        row.style.borderRadius = "8px";
        row.style.fontSize = "14px";
        row.style.border = "1px solid rgba(255,255,255,0.03)";
        row.style.background = "rgba(255,255,255,0.01)";

        // Mark correct / user selection visually in results page:
        if(oi === qObj.answer){
          row.style.borderColor = "rgba(0,200,120,0.22)";
          row.style.background = "linear-gradient(90deg, rgba(0,200,120,0.06), rgba(0,200,120,0.02))";
        }
        if(userAns !== null && oi === userAns && oi !== qObj.answer){
          row.style.borderColor = "rgba(255,90,90,0.22)";
          row.style.background = "linear-gradient(90deg, rgba(255,90,90,0.06), rgba(255,90,90,0.01))";
        }

        const left = document.createElement("div");
        left.textContent = `${String.fromCharCode(65+oi)}. ${opt}`;
        const right = document.createElement("div");
        right.style.fontWeight = "700";
        right.style.fontSize = "13px";
        if(oi === qObj.answer) right.textContent = "Answer";
        if(userAns !== null && oi === userAns && oi !== qObj.answer) right.textContent = "Your choice";
        if(userAns !== null && oi === userAns && oi === qObj.answer) right.textContent = "Your choice";

        row.appendChild(left);
        row.appendChild(right);
        ul.appendChild(row);
      });

      block.appendChild(ul);
      // small spacer
      const spacer = document.createElement("div");
      spacer.style.height = "6px";
      block.appendChild(spacer);
    }

    // final small footer for this image
    const footer = document.createElement("div");
    footer.style.marginTop = "12px";
    footer.style.display = "flex";
    footer.style.justifyContent = "space-between";
    footer.style.alignItems = "center";
    footer.innerHTML = `<div style="font-weight:700">Made by Syed Qammar Ali</div><div style="font-weight:800">Page for Q ${chunk.start+1} - ${chunk.end}</div>`;
    block.appendChild(footer);

    tempWrapper.appendChild(block);

    // render canvas
    // use higher scale to avoid zoom/poor quality
    const scale = Math.min(2.2, (window.devicePixelRatio || 1) * 1.6);
    // eslint-disable-next-line no-await-in-loop
    const canvas = await html2canvas(block, { scale, useCORS: true, backgroundColor: null });
    const imgData = canvas.toDataURL("image/jpeg", 0.95);
    images.push({ data: imgData, width: canvas.width, height: canvas.height });
    tempWrapper.removeChild(block);
  }

  // remove wrapper
  document.body.removeChild(tempWrapper);

  // Build PDF with all images
  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 10;
  const maxWidth = pageWidth - margin * 2;
  const maxHeight = pageHeight - margin * 2;
  const pxToMm = (px) => (px * 25.4) / 96; // px (96dpi) -> mm

  images.forEach((img, idx) => {
    const imgWmm = pxToMm(img.width);
    const imgHmm = pxToMm(img.height);
    const widthRatio = maxWidth / imgWmm;
    const heightRatio = maxHeight / imgHmm;
    const ratio = Math.min(widthRatio, heightRatio, 1);
    const renderW = imgWmm * ratio;
    const renderH = imgHmm * ratio;
    const x = (pageWidth - renderW) / 2;
    const y = (pageHeight - renderH) / 2;

    if(idx > 0) pdf.addPage();
    pdf.addImage(img.data, "JPEG", x, y, renderW, renderH, undefined, "FAST");
  });

  const filename = `${state.chapter ? state.chapter.id : "quiz"}_results.pdf`;
  pdf.save(filename);
}

/* UI helpers */
function toggleView(viewId){
  const views = ["homeView","quizView","resultsView"];
  views.forEach(v => {
    const el = document.getElementById(v);
    if(v === viewId) el.classList.remove("hidden");
    else el.classList.add("hidden");
  });
}

/* Home / Retry buttons */
function setupHomeButton(){
  document.getElementById("homeBtn").addEventListener("click", () => {
    toggleView("homeView");
  });
}
function setupRetry(){
  document.getElementById("retryBtn").addEventListener("click", () => {
    toggleView("homeView");
  });
}
