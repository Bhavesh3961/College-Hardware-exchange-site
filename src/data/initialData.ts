import { User, HardwareItem, RentalRequest, CommunityRequest, NotificationItem } from '../types';

export const DEMO_USERS: User[] = [
  {
    prn: '2021001234',
    name: 'Aarav Sharma',
    email: '2021001234@adypu.edu.in',
    department: 'School of Engineering (ECE & Embedded IoT)',
    year: 'Final Year B.Tech',
    role: 'student',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    trustScore: 4.95,
    completedExchanges: 18,
    isVerified: true,
    walletDeposit: 3000,
  },
  {
    prn: 'FAC-201889',
    name: 'Dr. Rajesh Kulkarni',
    email: 'rajesh.kulkarni@adypu.edu.in',
    department: 'Central Robotics & Automation FabLab Incharge',
    role: 'lab_incharge',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    trustScore: 5.0,
    completedExchanges: 94,
    isVerified: true,
    walletDeposit: 15000,
  },
  {
    prn: '2022004589',
    name: 'Priya Verma',
    email: '2022004589@adypu.edu.in',
    department: 'School of Engineering (Mechanical & Robotics)',
    year: '3rd Year B.Tech',
    role: 'student',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    trustScore: 4.88,
    completedExchanges: 12,
    isVerified: true,
    walletDeposit: 2200,
  },
];

export const INITIAL_HARDWARE_ITEMS: HardwareItem[] = [
  // ==========================================
  // 1. Microcontrollers & Single-Board Computers
  // ==========================================
  {
    id: 'h-01',
    title: 'Arduino Uno R3 / R4 WiFi',
    category: 'microcontrollers',
    department: 'School of Engineering (ECE & Embedded)',
    ownerPrn: '2021001234',
    ownerName: 'Aarav Sharma',
    ownerRole: 'student',
    ownerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    ownerDepartment: 'Dept of Electronics & Telecommunication',
    location: 'Innovation Center - Lab 102 / Central Hub',
    dailyRate: 25,
    deposit: 300,
    status: 'available',
    condition: 'Lab Mint (A+)',
    isLabGrade: true,
    isFacultyVerified: true,
    description: 'Industry-standard microcontroller board featuring ATmega328P / Renesas RA4M1 32-bit ARM Cortex-M4 with integrated Wi-Fi & BLE. Operates at 5V with 14 digital I/O pins and 6 analog inputs for rapid embedded prototyping.',
    specs: [
      'Microcontroller: ATmega328P / RA4M1 32-bit ARM Cortex-M4 (48 MHz)',
      'Operating Voltage: 5V (Input Voltage Recommended: 7–12V DC)',
      '14 Digital I/O Pins (6 PWM outputs) & 6 Analog Inputs (10-bit ADC)',
      'Integrated Wi-Fi (ESP32-S3) & Bluetooth Low Energy (BLE) on R4 WiFi',
      'Flash Memory: 32 KB (ATmega328P) / 256 KB (RA4M1), SRAM: 2 KB / 32 KB'
    ],
    includedAccessories: ['USB-A to USB-B High-Speed Data Cable', 'Protective Clear Acrylic Base', '20-Piece Dupont Jumper Wire Set'],
    images: [
      'https://images.unsplash.com/photo-1553406830-ef2513450d76?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80'
    ],
    maxRentalDays: 10,
    totalRentals: 34,
    rating: 4.9,
    serialNumber: 'ADYPU-ARD-UNO-2024-01'
  },
  {
    id: 'h-02',
    title: 'ESP32 DevKit V1',
    category: 'microcontrollers',
    department: 'School of Engineering (IoT & CSE)',
    ownerPrn: '2022004589',
    ownerName: 'Priya Verma',
    ownerRole: 'student',
    ownerAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    ownerDepartment: 'School of Engineering',
    location: 'DYP Central FabLab / Innovation Bay 2',
    dailyRate: 30,
    deposit: 350,
    status: 'available',
    condition: 'Lab Mint (A+)',
    isLabGrade: true,
    isFacultyVerified: true,
    description: 'High-performance IoT powerhouse with Dual-core Xtensa 32-bit LX6 running at 240 MHz. Features built-in 2.4 GHz Wi-Fi and Bluetooth 4.2/BLE, 520 KB SRAM, and CP2102 USB-to-UART bridge on a breadboard-friendly 30-pin board.',
    specs: [
      'Dual-core Xtensa 32-bit LX6 microprocessor (Adjustable 80–240 MHz)',
      'Integrated 2.4 GHz Wi-Fi (802.11 b/g/n) & Bluetooth 4.2 / BLE dual mode',
      '520 KB internal SRAM + 4MB SPI Flash memory',
      '30-pin breadboard compatible layout with capacitive touch pins, DAC, ADC, I2C, SPI, UART',
      'Operating Voltage: 3.3V logic (5V input via Micro-USB with onboard LDO regulator)'
    ],
    includedAccessories: ['Micro-USB High-Speed Cable', 'Mini 400-Point Solderless Breadboard', 'Anti-Static ESD Shielded Box'],
    images: [
      'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=800&auto=format&fit=crop&q=80'
    ],
    maxRentalDays: 14,
    totalRentals: 48,
    rating: 5.0,
    serialNumber: 'ADYPU-ESP32-DEV-4412'
  },
  {
    id: 'h-03',
    title: 'Raspberry Pi 4 Model B (4GB / 8GB)',
    category: 'microcontrollers',
    department: 'School of Engineering (AI & Embedded)',
    ownerPrn: 'FAC-201889',
    ownerName: 'Dr. Rajesh Kulkarni',
    ownerRole: 'lab_incharge',
    ownerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    ownerDepartment: 'Central Innovation & Robotics Lab',
    location: 'Innovation Center - Lab 304 (3rd Floor)',
    dailyRate: 75,
    deposit: 800,
    status: 'available',
    condition: 'Lab Mint (A+)',
    isLabGrade: true,
    isFacultyVerified: true,
    description: 'Complete Quad-core Cortex-A72 (1.5 GHz) 64-bit single-board computer with 4GB/8GB LPDDR4 RAM, dual 4K micro-HDMI outputs, True Gigabit Ethernet, USB 3.0, and Raspberry Pi OS 64-bit pre-installed on high-speed A1 microSD.',
    specs: [
      'Broadcom BCM2711 Quad-core Cortex-A72 (ARM v8) 64-bit SoC @ 1.5 GHz',
      '4GB / 8GB LPDDR4-3200 SDRAM',
      'Dual micro-HDMI ports with up to 4Kp60 resolution display support',
      'Gigabit Ethernet + Dual-band 2.4/5.0 GHz IEEE 802.11ac wireless + Bluetooth 5.0',
      '2x USB 3.0 ports, 2x USB 2.0 ports, standard 40-pin GPIO header'
    ],
    includedAccessories: ['Official 15.3W USB-C Power Adapter (5.1V 3A)', 'Micro-HDMI to Standard HDMI Cable', '64GB SanDisk Ultra A1 microSD (Pre-flashed)', 'Aluminum Armor Passive Heatsink Case'],
    images: [
      'https://images.unsplash.com/photo-1580894732444-8ecded7900cd?w=800&auto=format&fit=crop&q=80'
    ],
    maxRentalDays: 14,
    totalRentals: 52,
    rating: 4.95,
    serialNumber: 'RPI4B-ADYPU-8902'
  },
  {
    id: 'h-04',
    title: 'STM32 Nucleo-F401RE',
    category: 'microcontrollers',
    department: 'School of Engineering (ECE & Automation)',
    ownerPrn: '2021001234',
    ownerName: 'Aarav Sharma',
    ownerRole: 'student',
    ownerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    ownerDepartment: 'Dept of Electronics & Telecommunication',
    location: 'Electronics Lab 102 - Equipment Bay B',
    dailyRate: 40,
    deposit: 450,
    status: 'available',
    condition: 'Lab Mint (A+)',
    isLabGrade: true,
    isFacultyVerified: true,
    description: 'Arm Cortex-M4 32-bit development board running at 84 MHz with Floating Point Unit (FPU), 512 KB Flash, 96 KB SRAM, Arduino Uno V3 connector compatibility, and integrated ST-LINK/V2-1 hardware debugger.',
    specs: [
      '32-bit ARM Cortex-M4 CPU with FPU, Adaptive Real-Time accelerator (ART Accelerator™) @ 84 MHz',
      '512 KB Flash memory, 96 KB SRAM',
      'Arduino Uno V3 header support + ST morpho extension pin headers for full I/O access',
      'On-board ST-LINK/V2-1 debugger/programmer with SWD connector',
      'Flexible power-supply: USB VBUS or external source (3.3V, 5V, 7–12V)'
    ],
    includedAccessories: ['Mini-USB Programming Cable', 'Pinout Pin-Mapping Quick Reference Card', 'Hard Shell Plastic Case'],
    images: [
      'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80'
    ],
    maxRentalDays: 10,
    totalRentals: 28,
    rating: 4.85,
    serialNumber: 'STM32-NUCLEO-F401-088'
  },
  {
    id: 'h-05',
    title: 'NVIDIA Jetson Nano Developer Kit',
    category: 'microcontrollers',
    department: 'Central AI & Robotics Lab',
    ownerPrn: 'FAC-201889',
    ownerName: 'Dr. Rajesh Kulkarni',
    ownerRole: 'lab_incharge',
    ownerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    ownerDepartment: 'Robotics & Automation Dept',
    location: 'Innovation Center - Lab 304 (AI Vision Desk)',
    dailyRate: 110,
    deposit: 1200,
    status: 'available',
    condition: 'Lab Mint (A+)',
    isLabGrade: true,
    isFacultyVerified: true,
    description: 'Embedded AI platform delivering 472 GFLOPS FP16 compute via a 128-core NVIDIA Maxwell GPU and Quad-core ARM A57 CPU. Pre-configured with JetPack SDK, CUDA 10.2, TensorRT, and OpenCV for computer vision and edge deep learning.',
    specs: [
      'GPU: 128-core NVIDIA Maxwell™ architecture GPU',
      'CPU: Quad-core ARM® Cortex®-A57 MPCore processor @ 1.43 GHz',
      'Memory: 4GB 64-bit LPDDR4 25.6 GB/s',
      'AI Compute Performance: 472 GFLOPS FP16',
      'Connectivity: Gigabit Ethernet, M.2 Key E slot, 4x USB 3.0, HDMI 2.0 & eDP 1.4, MIPI CSI-2 camera connector'
    ],
    includedAccessories: ['5V 4A DC Barrel Power Supply', 'IMX219 8MP CSI Camera Module with Ribbon Cable', '128GB High-Endurance microSD (JetPack 4.6 Pre-flashed)', 'Active PWM Heatsink Cooling Fan'],
    images: [
      'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&auto=format&fit=crop&q=80'
    ],
    maxRentalDays: 14,
    totalRentals: 42,
    rating: 5.0,
    serialNumber: 'JET-NANO-ADYPU-2024'
  },

  // ==========================================
  // 2. Sensors & Input Modules
  // ==========================================
  {
    id: 'h-06',
    title: 'HC-SR04 Ultrasonic Sensor',
    category: 'sensors',
    department: 'School of Engineering (Robotics & Mechatronics)',
    ownerPrn: '2021001234',
    ownerName: 'Aarav Sharma',
    ownerRole: 'student',
    ownerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    ownerDepartment: 'Dept of Electronics & Telecommunication',
    location: 'Innovation Center - Lab 102',
    dailyRate: 15,
    deposit: 100,
    status: 'available',
    condition: 'Lab Mint (A+)',
    isLabGrade: false,
    isFacultyVerified: true,
    description: 'Non-contact ultrasonic distance measuring module providing 2 cm to 400 cm ranging capability with 3 mm measurement accuracy. Operates on 5V DC with high noise immunity for obstacle avoidance robotics.',
    specs: [
      'Measuring Range: 2 cm to 400 cm (0.8 inch to 157 inches)',
      'Ranging Accuracy: 3 mm precision',
      'Operating Voltage: 5V DC (Working Current: 15mA)',
      'Measuring Angle: 15 degrees effective cone',
      'Trigger Input Signal: 10µs TTL pulse; Echo Output Signal: TTL PWL signal'
    ],
    includedAccessories: ['4-Pin DuPont Female-to-Male Wires', 'Acrylic Mounting Bracket with Screws'],
    images: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&auto=format&fit=crop&q=80'
    ],
    maxRentalDays: 7,
    totalRentals: 62,
    rating: 4.9,
    serialNumber: 'ADYPU-SENS-HCSR04-11'
  },
  {
    id: 'h-07',
    title: 'MPU6050 Accelerometer & Gyroscope',
    category: 'sensors',
    department: 'School of Engineering (Robotics & Drones)',
    ownerPrn: '2022004589',
    ownerName: 'Priya Verma',
    ownerRole: 'student',
    ownerAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    ownerDepartment: 'School of Engineering',
    location: 'DYP Central Workshop / C-Block Cafe',
    dailyRate: 20,
    deposit: 150,
    status: 'available',
    condition: 'Lab Mint (A+)',
    isLabGrade: true,
    isFacultyVerified: true,
    description: '6-axis MotionTracking device combining a 3-axis gyroscope and a 3-axis accelerometer with an onboard Digital Motion Processor (DMP) communicating over standard I2C at up to 400kHz.',
    specs: [
      '3-Axis Gyroscope with selectable full scale range of ±250, ±500, ±1000, and ±2000°/sec (dps)',
      '3-Axis Accelerometer with user-programmable full scale range of ±2g, ±4g, ±8g, and ±16g',
      'Digital Motion Processor (DMP™) offloads complex MotionFusion 6-axis algorithms',
      'I2C digital output interface (Slave address: 0x68 / 0x69 via AD0 pin)',
      'Operating Voltage: 3.3V–5V DC (onboard ultra-low dropout voltage regulator)'
    ],
    includedAccessories: ['Pre-soldered Straight & 90-Degree Header Pins', '4-Pin I2C Dupont Connection Wires'],
    images: [
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&auto=format&fit=crop&q=80'
    ],
    maxRentalDays: 7,
    totalRentals: 45,
    rating: 4.95,
    serialNumber: 'ADYPU-SENS-MPU6050-89'
  },
  {
    id: 'h-08',
    title: 'DHT22 Temperature & Humidity Sensor',
    category: 'sensors',
    department: 'School of Engineering (IoT & Weather Station Lab)',
    ownerPrn: '2021001234',
    ownerName: 'Aarav Sharma',
    ownerRole: 'student',
    ownerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    ownerDepartment: 'Dept of Electronics & Telecommunication',
    location: 'Innovation Center - Lab 102',
    dailyRate: 15,
    deposit: 120,
    status: 'available',
    condition: 'Lab Mint (A+)',
    isLabGrade: false,
    isFacultyVerified: true,
    description: 'High-precision capacitive humidity and thermistor temperature sensor module (AM2302) with single-bus digital calibrated output signal. Ideal for micro-climate monitoring and IoT environmental telemetry.',
    specs: [
      'Temperature Measuring Range: -40°C to +80°C (Accuracy: ±0.5°C)',
      'Humidity Measuring Range: 0–100% RH (Accuracy: ±2–5% RH)',
      'Power Supply: 3.3V–6V DC (Ultra-low power: 1–1.5mA during measurement)',
      'Sampling Period: 2 seconds (0.5 Hz sampling rate)',
      'Single-bus digital signal output protocol'
    ],
    includedAccessories: ['4.7kΩ Pull-up Resistor', '3-Pin Female-to-Male Dupont Wires'],
    images: [
      'https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?w=800&auto=format&fit=crop&q=80'
    ],
    maxRentalDays: 7,
    totalRentals: 39,
    rating: 4.8,
    serialNumber: 'ADYPU-SENS-DHT22-03'
  },
  {
    id: 'h-09',
    title: 'MQ-135 Air Quality & Gas Sensor',
    category: 'sensors',
    department: 'Environmental Engineering & IoT Lab',
    ownerPrn: 'FAC-201889',
    ownerName: 'Dr. Rajesh Kulkarni',
    ownerRole: 'lab_incharge',
    ownerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    ownerDepartment: 'Central Innovation Center',
    location: 'Innovation Center - Lab 304',
    dailyRate: 20,
    deposit: 150,
    status: 'available',
    condition: 'Lab Mint (A+)',
    isLabGrade: true,
    isFacultyVerified: true,
    description: 'Gas sensor module sensitive to harmful gases and smoke in atmospheric air. Detects Ammonia (NH3), Nitrogen Oxides (NOx), Alcohol, Benzene, Smoke, and Carbon Dioxide (CO2) for air quality control systems.',
    specs: [
      'Target Gases: Ammonia (NH3), Nitrogen oxides (NOx), Alcohol, Benzene, Smoke, CO2',
      'Detection Concentration Scope: 10 ppm to 1000 ppm',
      'Dual Signal Outputs: Analog voltage output (A0) + TTL digital output (D0 with LM393 potentiometer threshold)',
      'Operating Voltage: 5.0V ± 0.1V DC (Heater power dissipation: ~800mW)',
      'Preheat Duration: 24–48 hours for laboratory baseline calibration'
    ],
    includedAccessories: ['4-Pin Ribbon DuPont Connecting Cables', 'Air Quality Calibration Guide Sheet'],
    images: [
      'https://images.unsplash.com/photo-1581092335878-2d9ff86ca2bf?w=800&auto=format&fit=crop&q=80'
    ],
    maxRentalDays: 7,
    totalRentals: 27,
    rating: 4.75,
    serialNumber: 'ADYPU-MQ135-2024'
  },
  {
    id: 'h-10',
    title: 'RC522 RFID Module',
    category: 'sensors',
    department: 'School of Engineering (Security & Embedded)',
    ownerPrn: '2021001234',
    ownerName: 'Aarav Sharma',
    ownerRole: 'student',
    ownerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    ownerDepartment: 'Dept of Electronics & Telecommunication',
    location: 'Innovation Center - Lab 102',
    dailyRate: 20,
    deposit: 150,
    status: 'available',
    condition: 'Lab Mint (A+)',
    isLabGrade: false,
    isFacultyVerified: true,
    description: 'Highly integrated contactless 13.56 MHz reader/writer chip module based on MFRC522. Supports ISO/IEC 14443A/MIFARE cards and transponders with high-speed SPI interface (up to 10 Mbit/s) for campus smart attendance projects.',
    specs: [
      'Operating Frequency: 13.56 MHz (ISO 14443A standard)',
      'Host Interface: High-speed SPI (supports UART & I2C configurations)',
      'Maximum Data Transfer Rate: 10 Mbit/s',
      'Operating Voltage: 3.3V DC (Current: 13–26mA, Sleep current: <10µA)',
      'Effective Read Distance: Up to 50 mm (depending on antenna geometry)'
    ],
    includedAccessories: ['1x S50 Mifare Contactless White Card', '1x Blue RFID Keyfob Transponder', 'Pre-soldered 8-Pin Straight Headers', '8-Pin DuPont Connector Wire Bundle'],
    images: [
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=80'
    ],
    maxRentalDays: 7,
    totalRentals: 51,
    rating: 4.9,
    serialNumber: 'RC522-RFID-ADYPU-77'
  },

  // ==========================================
  // 3. Actuators, Motors & Drivers
  // ==========================================
  {
    id: 'h-11',
    title: 'NEMA 17 Stepper Motor',
    category: 'actuators_motors',
    department: 'School of Engineering (Robotics & Mechatronics)',
    ownerPrn: 'FAC-201889',
    ownerName: 'Dr. Rajesh Kulkarni',
    ownerRole: 'lab_incharge',
    ownerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    ownerDepartment: 'Central Innovation Center',
    location: 'Innovation Center - Lab 304 (Robotics Bay)',
    dailyRate: 35,
    deposit: 300,
    status: 'available',
    condition: 'Lab Mint (A+)',
    isLabGrade: true,
    isFacultyVerified: true,
    description: 'High-torque bipolar hybrid stepper motor with 1.8° step angle (200 steps per revolution) and holding torque of 40 N·cm (56 oz·in). Ideal for 3D printers, CNC routers, robotic arms, and linear slide stages.',
    specs: [
      'Step Angle: 1.8° (200 steps per full revolution)',
      'Holding Torque: 40 N·cm (56 oz·in / 0.4 N·m)',
      'Rated Current: 1.2A per phase (Bipolar 4-wire)',
      'Frame Size: 42 x 42 mm (NEMA 17 standard) x 38 mm body length',
      'Shaft Diameter: 5 mm D-cut shaft (20 mm length)'
    ],
    includedAccessories: ['1-Meter 4-Pin XH2.54 to Dupont Cable', 'Steel L-Shaped Mounting Bracket with M3 Screws'],
    images: [
      'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=800&auto=format&fit=crop&q=80'
    ],
    maxRentalDays: 10,
    totalRentals: 38,
    rating: 4.9,
    serialNumber: 'NEMA17-ADYPU-2024-12'
  },
  {
    id: 'h-12',
    title: 'SG90 Micro Servo Motor',
    category: 'actuators_motors',
    department: 'School of Engineering (Robotics & Aeromodelling)',
    ownerPrn: '2022004589',
    ownerName: 'Priya Verma',
    ownerRole: 'student',
    ownerAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    ownerDepartment: 'School of Engineering',
    location: 'DYP Central Workshop / C-Block',
    dailyRate: 15,
    deposit: 100,
    status: 'available',
    condition: 'Lab Mint (A+)',
    isLabGrade: false,
    isFacultyVerified: true,
    description: 'Lightweight, high-output 9g micro servo motor with 1.8 kg·cm stall torque. Designed for robotic pan-tilt camera gimbals, RC aircraft control surfaces, smart door locks, and animatronics.',
    specs: [
      'Weight: 9 grams (Dimension: 22.2 x 11.8 x 31 mm)',
      'Stall Torque: 1.8 kg·cm (at 4.8V DC)',
      'Operating Speed: 0.10 sec / 60 degrees (at 4.8V without load)',
      'Operating Voltage: 4.8V to 6.0V DC (Standard 50Hz PWM control)',
      'Gear Type: High-impact nylon gear train'
    ],
    includedAccessories: ['3x Servo Horns / Output Arms (Single, Double, Cross)', 'Set of Mounting Screws', '25 cm 3-Pin JR Connector Cable'],
    images: [
      'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&auto=format&fit=crop&q=80'
    ],
    maxRentalDays: 7,
    totalRentals: 73,
    rating: 4.85,
    serialNumber: 'SG90-SERVO-ADYPU-99'
  },
  {
    id: 'h-13',
    title: 'L298N Dual H-Bridge Motor Driver',
    category: 'actuators_motors',
    department: 'School of Engineering (Robotics & Mechatronics)',
    ownerPrn: '2021001234',
    ownerName: 'Aarav Sharma',
    ownerRole: 'student',
    ownerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    ownerDepartment: 'Dept of Electronics & Telecommunication',
    location: 'Innovation Center - Lab 102',
    dailyRate: 20,
    deposit: 150,
    status: 'available',
    condition: 'Lab Mint (A+)',
    isLabGrade: true,
    isFacultyVerified: true,
    description: 'High-power dual H-bridge motor driver module designed to drive two DC motors or one 2-phase / 4-phase stepper motor. Supports wide motor drive voltage of 5V–35V with 2A peak current per bridge and built-in 5V regulator.',
    specs: [
      'Driver Chip: ST L298N Dual Full-Bridge Driver IC with Heavy-Duty Heatsink',
      'Drive Voltage: 5V to 35V DC (Peak Current: 2A per bridge)',
      'Logical Voltage: 5V (Onboard 78M05 regulator enabled via jumper for logic supply)',
      'Control Mode: PWM speed regulation with independent direction control (IN1–IN4, ENA, ENB)',
      'Maximum Power: 25W continuous power dissipation'
    ],
    includedAccessories: ['Mini Flathead Screwdriver for Terminal Blocks', 'Logic Jumper Pins (ENA/ENB)', 'Connecting Dupont Wire Set'],
    images: [
      'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?w=800&auto=format&fit=crop&q=80'
    ],
    maxRentalDays: 7,
    totalRentals: 46,
    rating: 4.9,
    serialNumber: 'L298N-DRIVER-ADYPU-51'
  },
  {
    id: 'h-14',
    title: '5V 4-Channel Relay Module',
    category: 'actuators_motors',
    department: 'School of Engineering (Home Automation & Power Electronics)',
    ownerPrn: 'FAC-201889',
    ownerName: 'Dr. Rajesh Kulkarni',
    ownerRole: 'lab_incharge',
    ownerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    ownerDepartment: 'Central Innovation Center',
    location: 'Innovation Center - Lab 304',
    dailyRate: 25,
    deposit: 200,
    status: 'available',
    condition: 'Lab Mint (A+)',
    isLabGrade: true,
    isFacultyVerified: true,
    description: 'Optocoupler-isolated 4-channel relay expansion board capable of switching high-power AC/DC loads directly from Arduino, ESP32, or Raspberry Pi GPIO pins. Features optical galvanic isolation to safeguard digital controllers.',
    specs: [
      'Switching Capacity: 10A 250V AC / 10A 30V DC maximum load per channel',
      'Trigger Voltage: 5V DC (Low / High level trigger configurable with onboard optocouplers)',
      'Optical Isolation: 4x EL817 optocouplers for transient voltage protection',
      'LED Status Indicators: Power LED + 4x Channel status activation LEDs',
      'Output Contacts: Normally Open (NO), Common (COM), Normally Closed (NC) screw terminals'
    ],
    includedAccessories: ['6-Pin Female-to-Female Ribbon Jumper Cable', 'Insulated Acrylic Safety Underplate'],
    images: [
      'https://images.unsplash.com/photo-1581093588401-fbb62a02f120?w=800&auto=format&fit=crop&q=80'
    ],
    maxRentalDays: 10,
    totalRentals: 31,
    rating: 4.8,
    serialNumber: 'RELAY4-ADYPU-2024'
  },

  // ==========================================
  // 4. Lab Tools & Measurement Gear
  // ==========================================
  {
    id: 'h-15',
    title: 'Digital Multimeter (Aneng AN8008 True-RMS)',
    category: 'lab_tools',
    department: 'Electronics & Instrumentation Lab',
    ownerPrn: '2021001234',
    ownerName: 'Aarav Sharma',
    ownerRole: 'student',
    ownerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    ownerDepartment: 'Dept of Electronics & Telecommunication',
    location: 'Electronics Lab 102 - Equipment Desk',
    dailyRate: 35,
    deposit: 350,
    status: 'available',
    condition: 'Lab Mint (A+)',
    isLabGrade: true,
    isFacultyVerified: true,
    description: 'High-precision 9999-count True-RMS auto-ranging digital multimeter with back-lit LCD. Measures AC/DC voltage (up to 750V/999.9V), AC/DC current (up to 9.999A), resistance, capacitance, frequency, duty cycle, and square wave output.',
    specs: [
      'Display Counts: 9999 Counts with True-RMS measurement and Auto-ranging',
      'DC Voltage Range: 9.999mV to 999.9V (±0.5%); AC Voltage: 9.999mV to 750V (±1.0%)',
      'DC/AC Current Range: 99.99µA to 9.999A (±1.0% to ±1.2%)',
      'Resistance: 99.99Ω to 9.999MΩ; Capacitance: 9.999nF to 9.999mF; Frequency: up to 9.999MHz',
      'Safety Standards: CAT III 600V with square wave generator output mode'
    ],
    includedAccessories: ['Pair of Gold-Plated Precision Needle Probes', 'Alligator Clip Test Leads Set', 'Zippered Hard Protective Storage Pouch', '2x AAA Alkaline Batteries installed'],
    images: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&auto=format&fit=crop&q=80'
    ],
    maxRentalDays: 7,
    totalRentals: 58,
    rating: 4.95,
    serialNumber: 'ANENG-AN8008-ADYPU-19'
  },
  {
    id: 'h-16',
    title: 'Portable USB Oscilloscope (Hantek 6022BE)',
    category: 'lab_tools',
    department: 'Central Electronics & Embedded Systems Lab',
    ownerPrn: 'FAC-201889',
    ownerName: 'Dr. Rajesh Kulkarni',
    ownerRole: 'lab_incharge',
    ownerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    ownerDepartment: 'Central Innovation Center',
    location: 'Innovation Center - Lab 304 (Oscilloscope Bay)',
    dailyRate: 70,
    deposit: 600,
    status: 'available',
    condition: 'Lab Mint (A+)',
    isLabGrade: true,
    isFacultyVerified: true,
    description: 'PC-based 2-channel digital storage oscilloscope with 20 MHz bandwidth and 48 MSa/s real-time sampling rate. Features FFT spectrum analysis, cursor measurements, waveform math, and USB bus power for bench and field hardware debugging.',
    specs: [
      'Channels: 2 Analog Channels with standard BNC inputs',
      'Bandwidth: 20 MHz (-3dB); Real-time Sample Rate: 48 MSa/s',
      'Memory Depth: 1M samples per channel',
      'Trigger Types: Edge (Rising / Falling), Trigger Source: CH1, CH2',
      'Math & Analysis: Addition, Subtraction, Multiplication, Division, and FFT Frequency Spectrum'
    ],
    includedAccessories: ['2x Switchable 1X / 10X BNC Oscilloscope Probes (60 MHz rated)', 'USB 2.0 Host Connection Cable', 'Probe Calibration Screwdriver & Colored Identification Rings', 'Padded Carrying Case'],
    images: [
      'https://images.unsplash.com/photo-1581092162384-8987c1d64718?w=800&auto=format&fit=crop&q=80'
    ],
    maxRentalDays: 7,
    totalRentals: 44,
    rating: 4.9,
    serialNumber: 'HANTEK-6022BE-ADYPU-04'
  },
  {
    id: 'h-17',
    title: 'Variable DC Bench Power Supply (0–30V, 0–5A)',
    category: 'lab_tools',
    department: 'Central Prototyping Workshop',
    ownerPrn: 'FAC-201889',
    ownerName: 'Central Workshop (Dr. Rajesh Kulkarni)',
    ownerRole: 'lab_incharge',
    ownerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    ownerDepartment: 'Central Innovation Center',
    location: 'Innovation Center - Lab 102 (Power Electronics Bay)',
    dailyRate: 60,
    deposit: 600,
    status: 'available',
    condition: 'Lab Mint (A+)',
    isLabGrade: true,
    isFacultyVerified: true,
    description: 'Regulated linear bench DC power supply with continuously adjustable 0–30V output voltage and 0–5A current limiting. Features 3-digit LED displays, Constant Voltage (CV) and Constant Current (CC) auto-switch, and short-circuit protection.',
    specs: [
      'Output Voltage: 0–30V DC Continuously Adjustable (Coarse & Fine Knobs)',
      'Output Current: 0–5A Continuously Adjustable (Current Limit Protection)',
      'Display: 3-Digit Dual LED Display (Voltage Resolution: 0.1V, Current: 0.01A)',
      'Operating Modes: Automatic Constant Voltage (CV) and Constant Current (CC) switching',
      'Protection: Over-Voltage, Over-Current, Over-Temperature, and Short-Circuit auto-cutoff'
    ],
    includedAccessories: ['Pair of Heavy-Duty Banana Plug to Alligator Clip Leads', 'Standard 3-Pin AC Power Cord', '2x Replacement 3A Fast-Blow Fuses'],
    images: [
      'https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?w=800&auto=format&fit=crop&q=80'
    ],
    maxRentalDays: 7,
    totalRentals: 36,
    rating: 4.9,
    serialNumber: 'PSU-30V5A-ADYPU-2024'
  },
  {
    id: 'h-18',
    title: '60W Temperature-Controlled Soldering Station',
    category: 'lab_tools',
    department: 'Central Prototyping FabLab',
    ownerPrn: '2022004589',
    ownerName: 'Priya Verma',
    ownerRole: 'student',
    ownerAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    ownerDepartment: 'School of Engineering',
    location: 'DYP Central Workshop / FabLab Bay 1',
    dailyRate: 40,
    deposit: 400,
    status: 'available',
    condition: 'Lab Mint (A+)',
    isLabGrade: true,
    isFacultyVerified: true,
    description: '60W professional ESD-safe temperature-adjustable soldering iron station (200°C to 480°C) with ceramic heating element, PID temperature stabilization, heat-resistant silicone cable, and brass wire tip cleaner.',
    specs: [
      'Power Output: 60W (Fast thermal heat-up to 300°C in under 20 seconds)',
      'Temperature Range: 200°C to 480°C (392°F to 896°F) with calibrated rotary dial',
      'Heating Element: Premium Japanese ceramic core with grounded ESD-safe tip',
      'Safety: Anti-static design with ground bonding plug and heat-resistant silicone cord',
      'Stand: Heavy iron base stand with cleaning sponge and brass wire tip cleaner'
    ],
    includedAccessories: ['5x Interchangeable Soldering Iron Tips (Conical, Chisel, Bevel, Knife, Needle)', 'Brass Wire Tip Cleaner with Rosin Flux Container', 'High-Purity 60/40 Solder Wire Tube (0.8mm)', 'ESD-15 Anti-Static Curved Precision Tweezers'],
    images: [
      'https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=800&auto=format&fit=crop&q=80'
    ],
    maxRentalDays: 7,
    totalRentals: 67,
    rating: 4.95,
    serialNumber: 'SOLD-STAT-60W-ADYPU-11'
  },

  // ==========================================
  // 5. Mechanical, Fabrication & Civil Tools
  // ==========================================
  {
    id: 'h-19',
    title: 'Ender 3 V2 3D Printer',
    category: 'mechanical_fab',
    department: 'Central Prototyping Workshop',
    ownerPrn: 'FAC-201889',
    ownerName: 'Central Workshop (Mr. D. Patil)',
    ownerRole: 'lab_incharge',
    ownerAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    ownerDepartment: 'Central Innovation Center',
    location: 'Workshop Bay 3 (Ground Floor B-Building)',
    dailyRate: 150,
    deposit: 1200,
    status: 'available',
    condition: 'Lab Mint (A+)',
    isLabGrade: true,
    isFacultyVerified: true,
    description: 'Precision desktop FDM 3D printer featuring a 220 x 220 x 250 mm build volume, silent 32-bit TMC2208 stepper drivers, Carborundum silicon glass heated bed, 0.1 mm layer resolution, and intuitive color UI for PLA, PETG, and TPU.',
    specs: [
      'Print Volume: 220 x 220 x 250 mm (8.7 x 8.7 x 9.8 inches)',
      'Motherboard: 32-bit Silent Motherboard with TMC2208 ultra-quiet stepper drivers (<50dB)',
      'Print Surface: Carborundum Silicon Crystal Glass Heated Bed (heats up to 100°C in 5 mins)',
      'Print Precision: ±0.1 mm (Standard 0.4 mm brass nozzle; Layer Height: 0.1–0.4 mm)',
      'Filament Compatibility: 1.75 mm PLA, PETG, TPU, ABS with power resume function'
    ],
    includedAccessories: ['1kg Spool of White Hyper PLA Filament', 'Stainless Steel Bed Scraper & Flush Wire Cutters', '8GB SD Card with USB Adapter & Cura Slicer Profiles', 'Spare 0.4mm MK8 Brass Nozzle + Nozzle Needles'],
    images: [
      'https://images.unsplash.com/photo-1631556097152-c39479bbfb93?w=800&auto=format&fit=crop&q=80'
    ],
    maxRentalDays: 7,
    totalRentals: 49,
    rating: 4.95,
    serialNumber: '3DP-ENDER3V2-ADYPU-01'
  },
  {
    id: 'h-20',
    title: 'Dremel 3000 Rotary Tool',
    category: 'mechanical_fab',
    department: 'Mechanical & Fabrication Workshop',
    ownerPrn: 'FAC-201889',
    ownerName: 'Dr. Rajesh Kulkarni',
    ownerRole: 'lab_incharge',
    ownerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    ownerDepartment: 'Central Innovation Center',
    location: 'Central Workshop - Mechanical Fabrication Bay',
    dailyRate: 50,
    deposit: 500,
    status: 'available',
    condition: 'Lab Mint (A+)',
    isLabGrade: true,
    isFacultyVerified: true,
    description: 'Versatile 130W multi-tool with variable speed from 10,000 to 33,000 RPM. Features the EZ Twist nose cap with integrated wrench for fast accessory changes across cutting, grinding, sanding, carving, and polishing chassis prototypes.',
    specs: [
      'Motor Power: 130W High-Efficiency Motor (230V 50Hz)',
      'Variable Speed: 10,000 to 33,000 RPM with smooth rotary dial control',
      'EZ Twist™ Nose Cap with integrated wrench for tool-free accessory changes',
      'Collet System: 3.2 mm (1/8 inch) multi-chuck compatibility with shaft lock button',
      'Ergonomics: Soft-grip housing for vibration reduction and pencil-grip precision control'
    ],
    includedAccessories: ['25-Piece Genuine Dremel Accessory Kit (Cut-off wheels, Sanding bands, Felt polishing discs, High-speed cutter)', 'Heavy-Duty Blow-Molded Storage Case', 'Accessory Collet & Wrench'],
    images: [
      'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?w=800&auto=format&fit=crop&q=80'
    ],
    maxRentalDays: 7,
    totalRentals: 41,
    rating: 4.85,
    serialNumber: 'DREMEL-3000-ADYPU-17'
  },
  {
    id: 'h-21',
    title: 'Digital Vernier Caliper (150 mm / 6 inch)',
    category: 'mechanical_fab',
    department: 'School of Engineering (Mechanical & Civil)',
    ownerPrn: '2021001234',
    ownerName: 'Aarav Sharma',
    ownerRole: 'student',
    ownerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    ownerDepartment: 'Dept of Electronics & Telecommunication',
    location: 'Innovation Center - Lab 102',
    dailyRate: 20,
    deposit: 200,
    status: 'available',
    condition: 'Lab Mint (A+)',
    isLabGrade: true,
    isFacultyVerified: true,
    description: 'Precision digital measurement caliper made of finely polished hardened stainless steel. Features 0.01 mm / 0.0005 inch resolution, ±0.02 mm accuracy, large high-contrast LCD screen, metric/inch quick toggle, and zero reset at any point.',
    specs: [
      'Measuring Range: 0–150 mm / 0–6 inches',
      'Resolution: 0.01 mm / 0.0005 inches (Accuracy: ±0.02 mm / 0.001 inches)',
      'Material: Heavy-Duty Hardened Stainless Steel with knurled thumb roller and locking screw',
      'Measurement Modes: Outside Diameter, Inside Diameter, Depth Step, and Differential Zeroing',
      'Display: High-contrast LCD screen with Millimeter / Inch unit one-touch conversion'
    ],
    includedAccessories: ['Fitted Protective Plastic Hard Case with Foam Inset', '2x LR44 Button Cell Batteries', 'Mini Calibration Screwdriver'],
    images: [
      'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&auto=format&fit=crop&q=80'
    ],
    maxRentalDays: 7,
    totalRentals: 55,
    rating: 4.9,
    serialNumber: 'CALIPER-DIGI-150-ADYPU'
  },
  {
    id: 'h-22',
    title: 'Bosch GLM 40 Laser Distance Meter',
    category: 'mechanical_fab',
    department: 'School of Engineering (Civil & Architecture)',
    ownerPrn: 'FAC-201889',
    ownerName: 'Dr. Rajesh Kulkarni',
    ownerRole: 'lab_incharge',
    ownerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    ownerDepartment: 'Central Innovation Center',
    location: 'Innovation Center - Lab 304',
    dailyRate: 45,
    deposit: 450,
    status: 'available',
    condition: 'Lab Mint (A+)',
    isLabGrade: true,
    isFacultyVerified: true,
    description: 'Professional 40-meter laser rangefinder with ±1.5 mm high measurement accuracy. IP54 certified for dust and splash protection on campus civil survey sites. Calculates length, area, volume, continuous tracking, and indirect Pythagoras heights.',
    specs: [
      'Measuring Range: 0.15 m to 40.00 m (0.5 ft to 132 ft)',
      'Measuring Accuracy: ±1.5 mm (Typical calibration standard)',
      'Measurement Functions: Length, Area, Volume, Continuous Tracking, and Pythagoras Indirect Height',
      'Protection Class: IP54 Dust and Splash Water Proof with rubberized shock-absorbing housing',
      'Display: Backlit 3-line display with memory storage of last 10 measurement cycles'
    ],
    includedAccessories: ['Protective Belt Pouch / Holster', 'Hand Lanyard Carrying Strap', '2x AAA Alkaline Batteries', 'Factory Calibration Certificate'],
    images: [
      'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=800&auto=format&fit=crop&q=80'
    ],
    maxRentalDays: 7,
    totalRentals: 32,
    rating: 4.9,
    serialNumber: 'BOSCH-GLM40-ADYPU-88'
  }
];

export const INITIAL_RENTAL_REQUESTS: RentalRequest[] = [
  {
    id: 'req-101',
    itemId: 'h-16',
    itemTitle: 'Portable USB Oscilloscope (Hantek 6022BE)',
    itemImage: 'https://images.unsplash.com/photo-1581092162384-8987c1d64718?w=800&auto=format&fit=crop&q=80',
    category: 'lab_tools',
    renterPrn: '2021001234',
    renterName: 'Aarav Sharma',
    renterEmail: '2021001234@adypu.edu.in',
    renterDepartment: 'School of Engineering (ECE & IoT)',
    ownerPrn: 'FAC-201889',
    ownerName: 'Dr. Rajesh Kulkarni',
    startDate: '2026-08-22',
    endDate: '2026-08-24',
    totalDays: 2,
    totalAmount: 140,
    depositAmount: 600,
    status: 'in_custody',
    pickupLocation: 'Innovation Center - Lab 304 (Oscilloscope Bay)',
    qrPassCode: 'ADYPU-PASS-789021',
    purpose: 'Debugging UART packet timing on ESP32 mesh nodes for Capstone Review.',
    inspectionPassed: true,
    custodyTimeline: [
      {
        step: 'Booking Requested & Verified',
        timestamp: 'Aug 21, 2026 - 10:15 AM',
        status: 'done',
        description: 'PRN 2021001234 verified by Lab Incharge Dr. Rajesh Kulkarni'
      },
      {
        step: 'Deposit Held & QR Pass Generated',
        timestamp: 'Aug 21, 2026 - 11:00 AM',
        status: 'done',
        description: '₹600 security deposit locked in campus escrow wallet'
      },
      {
        step: 'Lab Physical Inspection & Handover',
        timestamp: 'Aug 22, 2026 - 02:30 PM',
        status: 'done',
        description: 'Inspected 2 BNC probes + USB cable. Condition: Lab Mint A+'
      },
      {
        step: 'In Student Custody',
        timestamp: 'Current Status',
        status: 'current',
        description: 'Active on campus. Due back Aug 24 by 5:00 PM'
      },
      {
        step: 'Return Inspection & Deposit Refund',
        timestamp: 'Scheduled for Aug 24 - 5:00 PM',
        status: 'upcoming',
        description: 'Final probe continuity test & automatic security deposit release'
      }
    ]
  },
  {
    id: 'req-102',
    itemId: 'h-05',
    itemTitle: 'NVIDIA Jetson Nano Developer Kit',
    itemImage: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&auto=format&fit=crop&q=80',
    category: 'microcontrollers',
    renterPrn: '2022004589',
    renterName: 'Priya Verma',
    renterEmail: '2022004589@adypu.edu.in',
    renterDepartment: 'School of Engineering (Robotics)',
    ownerPrn: 'FAC-201889',
    ownerName: 'Dr. Rajesh Kulkarni',
    startDate: '2026-08-25',
    endDate: '2026-08-28',
    totalDays: 3,
    totalAmount: 330,
    depositAmount: 1200,
    status: 'approved',
    pickupLocation: 'Innovation Center - Lab 304 (AI Vision Desk)',
    qrPassCode: 'ADYPU-PASS-992014',
    purpose: 'Real-time YOLOv8 object detection on autonomous mobile robot prototype.',
    custodyTimeline: [
      {
        step: 'Booking Requested',
        timestamp: 'Aug 22, 2026 - 04:10 PM',
        status: 'done',
        description: 'Student PRN 2022004589 verified (Robotics Stream)'
      },
      {
        step: 'Faculty Approval Received',
        timestamp: 'Aug 23, 2026 - 09:30 AM',
        status: 'done',
        description: 'Approved by Lab Incharge Dr. Rajesh Kulkarni'
      },
      {
        step: 'Handover Scheduled',
        timestamp: 'Aug 25, 2026 - 10:00 AM',
        status: 'current',
        description: 'Present QR Pass at Innovation Center Lab 304'
      },
      {
        step: 'Active Custody & Testing',
        timestamp: 'Aug 25 - Aug 28',
        status: 'upcoming',
        description: '3 Days allocated'
      },
      {
        step: 'Lab Check-in & Return',
        timestamp: 'Aug 28, 2026 - 05:00 PM',
        status: 'upcoming',
        description: 'Camera ribbon & power supply inspection'
      }
    ]
  }
];

export const INITIAL_COMMUNITY_REQUESTS: CommunityRequest[] = [
  {
    id: 'com-01',
    requesterPrn: '2021008892',
    requesterName: 'Devansh Kadam',
    requesterDepartment: 'School of Engineering (Robotics)',
    title: 'Urgent: Need STM32 Nucleo-F401RE Board for Capstone Panel Review',
    category: 'microcontrollers',
    description: 'Looking to borrow an STM32 Nucleo board for 3 days to test FreeRTOS motor control firmware before our faculty review panel this Thursday. Will return in mint condition with original box.',
    neededFrom: '2026-08-24',
    neededUntil: '2026-08-27',
    urgency: 'Urgent (Review/Hackathon)',
    budgetOffer: '₹40/day + Free Canteen Coffee',
    responsesCount: 3,
    createdAt: '2 hours ago',
    status: 'open'
  },
  {
    id: 'com-02',
    requesterPrn: '2023001944',
    requesterName: 'Ananya Deshmukh',
    requesterDepartment: 'School of Engineering (ECE)',
    title: 'Looking for Aneng Multimeter / Oscilloscope for PCB Debugging',
    category: 'lab_tools',
    description: 'Troubleshooting a 5V buck converter circuit on custom breadboard. Need a True-RMS digital multimeter or USB scope for 24 hours.',
    neededFrom: '2026-08-23',
    neededUntil: '2026-08-24',
    urgency: 'Critical',
    budgetOffer: '₹50/day',
    responsesCount: 4,
    createdAt: '4 hours ago',
    status: 'open'
  },
  {
    id: 'com-03',
    requesterPrn: '2022003311',
    requesterName: 'Rohan Joshi',
    requesterDepartment: 'School of Engineering (Mechanical)',
    title: 'Need Digital Vernier Caliper for 3D Print Tolerancing',
    category: 'mechanical_fab',
    description: 'Verifying press-fit tolerance for 608ZZ ball bearings on custom gearbox casings. Need a 0.01mm digital caliper for 2 days.',
    neededFrom: '2026-08-26',
    neededUntil: '2026-08-28',
    urgency: 'Standard',
    budgetOffer: '₹25/day',
    responsesCount: 2,
    createdAt: '1 day ago',
    status: 'open'
  }
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Handover Pass Active: Hantek USB Oscilloscope',
    message: 'Your rental for Hantek 6022BE is currently in custody. Scheduled return: Aug 24 at 5:00 PM.',
    time: '10 mins ago',
    type: 'return_reminder',
    read: false
  },
  {
    id: 'notif-2',
    title: 'Rental Approved by Lab Head',
    message: 'Dr. Rajesh Kulkarni approved your request for NVIDIA Jetson Nano Developer Kit.',
    time: '2 hours ago',
    type: 'approval',
    read: false
  },
  {
    id: 'notif-3',
    title: 'Security Escrow Verification',
    message: 'Campus Wallet verified: ₹3,000 active security reserve balance on PRN 2021001234.',
    time: '1 day ago',
    type: 'system',
    read: true
  }
];
