import type { Tool } from '@/components/hudson/data';
import { TOOLS as HUDSON } from '@/components/hudson/data';
import { TOOL } from '@/components/case/data';
import { TOOLS as GO2 } from '@/components/go2/data';
import { TOOLS as CHOIR } from '@/components/choir/data';
import { TOOLS as HPC } from '@/components/hpc/data';
import { TOOLS as TERRA } from '@/components/terra/data';
import { TOOLS as NAV } from '@/components/nav/data';

const ALL: Tool[] = [...HUDSON, ...Object.values(TOOL), ...GO2, ...CHOIR, ...HPC, ...TERRA, ...NAV];
const tool = (t: string): Tool => ALL.find((x) => x.t === t) ?? { t };
export const TOOLS: Tool[] = ['ROS 2', 'Autoware', 'C++', 'Python', 'PyTorch', 'TensorRT', 'Nav2', 'NVIDIA CUDA', 'LIO-SAM', 'gsplat', 'Isaac Lab', 'MuJoCo', 'Jetson Orin Nano', 'ESP32', 'Parallax Propeller', 'OpenCV', 'Eigen', 'Gazebo', 'Slurm', 'AWS ParallelCluster', 'Docker', 'Hugging Face'].map(tool);

export const GROUPS: { t: string; items: string[] }[] = [
  { t: 'Languages', items: ['C++17', 'Python', 'C', 'CUDA', 'SQL', 'Bash'] },
  { t: 'Perception and computer vision', items: ['Point cloud processing', 'Camera-LiDAR calibration', 'Multi-object tracking', 'Extended Kalman filter', 'IMM', '2D and 3D detection', 'OpenCV', 'YOLO-E', 'YOLOv8', 'SAM 2', 'SegFormer', 'SigLIP 2', 'ArUco', 'SuperPoint', 'SuperGlue', 'CosPlace'] },
  { t: 'SLAM, mapping and state estimation', items: ['LIO-SAM', 'KISS-ICP', 'NDT', 'SLAM Toolbox', 'Pose-graph optimization', 'IMU preintegration', 'Scan Context', 'g2o', 'Visual odometry', '3D Gaussian splatting', 'Potree', 'Rerun'] },
  { t: 'Planning and control', items: ['Autoware', 'Nav2', 'Hybrid A*', 'A*', 'MPPI', 'MPC', 'PID', 'CVXPY', 'Quadratic programming', 'Control barrier functions', 'Distributed simplex'] },
  { t: 'Machine learning', items: ['PyTorch', 'TensorRT', 'ONNX', 'Knowledge distillation', 'FP16 quantization', 'EfficientViT', 'Depth Anything 3', 'PPO', 'rsl_rl', 'Optuna', 'FinBERT', 'OpenVINO', 'Hugging Face'] },
  { t: 'Simulation', items: ['Isaac Lab', 'MuJoCo', 'Gazebo', 'PyBullet', 'RoboDK', 'KUKA Sim Pro'] },
  { t: 'Embedded and real-time', items: ['ESP32', 'ESP-IDF', 'FreeRTOS', 'Teensy 4.1', 'Arduino', 'Parallax Propeller', 'CAN', 'I2C', 'SPI', 'UART', 'Bluetooth LE'] },
  { t: 'Sensors and robots', items: ['Ouster OS-0-128', 'Xsens MTi-680G', 'Orbbec depth cameras', 'Jetson AGX Orin', 'Jetson Orin Nano', 'Raspberry Pi 5', 'Unitree Go2', 'KUKA KR-6'] },
  { t: 'Cloud and infrastructure', items: ['AWS ParallelCluster', 'EC2', 'FSx for Lustre', 'CloudFormation', 'Slurm', 'Apptainer', 'Docker', 'Linux', 'Git', 'CI/CD', 'Cloudflare'] },
  { t: 'Data', items: ['mcap and ROS bags', 'Oracle', 'MySQL', 'Informatica PowerCenter', 'Cognos', 'Power BI', 'pandas', 'TensorBoard'] },
];
