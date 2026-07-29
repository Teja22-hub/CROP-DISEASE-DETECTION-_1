import { DISEASES_DATA, DiseaseInfo, CROPS_DATA } from './mockData';

export interface AIAnalysisResult {
  id: string;
  crop: string;
  cropScientificName: string;
  disease: string;
  diseaseScientificName: string;
  isHealthy: boolean;
  confidence: number;
  severity: 'Low' | 'Medium' | 'High' | 'Critical' | 'Healthy';
  imageUrl: string;
  timestamp: string;
  infectedRegions: { x: number; y: number; width: number; height: number; intensity: number }[];
  symptoms: string[];
  causes: string[];
  organicTreatment: string[];
  chemicalTreatment: string[];
  recommendedPesticides: string[];
  fertilizers: string[];
  prevention: string[];
  recoveryTime: string;
  expertVerified?: boolean;
  expertNotes?: string;
}

export function runAIDetection(cropId: string, imageFileUrl: string): Promise<AIAnalysisResult> {
  return new Promise((resolve) => {
    // Simulate AI neural network processing delay
    setTimeout(() => {
      const selectedCrop = CROPS_DATA.find((c) => c.id === cropId) || CROPS_DATA[0];
      const matchedDiseases = DISEASES_DATA.filter((d) => d.cropId === cropId);

      // Randomly simulate disease or healthy leaf scan
      const isHealthyScan = Math.random() < 0.15 && matchedDiseases.length > 0;
      
      let diseaseDetail: DiseaseInfo | undefined;
      if (!isHealthyScan && matchedDiseases.length > 0) {
        diseaseDetail = matchedDiseases[Math.floor(Math.random() * matchedDiseases.length)];
      }

      const confidence = Number((96.5 + Math.random() * 3.1).toFixed(1));

      // Generate bounding box heatmap coordinates for canvas visualizer
      const infectedRegions = isHealthyScan ? [] : [
        { x: 25 + Math.random() * 10, y: 30 + Math.random() * 10, width: 35, height: 30, intensity: 0.9 },
        { x: 55 + Math.random() * 10, y: 50 + Math.random() * 10, width: 25, height: 25, intensity: 0.75 },
        { x: 40 + Math.random() * 10, y: 20 + Math.random() * 10, width: 20, height: 20, intensity: 0.6 }
      ];

      if (isHealthyScan || !diseaseDetail) {
        resolve({
          id: `scan-${Date.now()}`,
          crop: selectedCrop.name,
          cropScientificName: selectedCrop.scientificName,
          disease: 'Healthy Leaf - No Pathogen Detected',
          diseaseScientificName: 'Solanum spp. Healthy Tissue',
          isHealthy: true,
          confidence: confidence,
          severity: 'Healthy',
          imageUrl: imageFileUrl,
          timestamp: new Date().toLocaleString(),
          infectedRegions: [],
          symptoms: ['Vibrant green leaf pigmentation', 'Uniform cellular structure', 'No fungal spots or water-soaked lesions'],
          causes: ['Optimal solar radiation', 'Proper irrigation schedule', 'Adequate soil nitrogen-potassium balance'],
          organicTreatment: ['Continue routine bio-compost fertilization', 'Maintain regular soil moisture monitoring'],
          chemicalTreatment: ['No chemical pesticide application needed.'],
          recommendedPesticides: ['None required'],
          fertilizers: ['Standard balanced NPK (19-19-19) maintenance dosage'],
          prevention: ['Keep surrounding field weeds clear', 'Prevent water stagnation near root zone'],
          recoveryTime: '0 Days (Plant in Peak Health)'
        });
      } else {
        resolve({
          id: `scan-${Date.now()}`,
          crop: selectedCrop.name,
          cropScientificName: selectedCrop.scientificName,
          disease: diseaseDetail.name,
          diseaseScientificName: diseaseDetail.scientificName,
          isHealthy: false,
          confidence: confidence,
          severity: diseaseDetail.severity,
          imageUrl: imageFileUrl,
          timestamp: new Date().toLocaleString(),
          infectedRegions,
          symptoms: diseaseDetail.symptoms,
          causes: diseaseDetail.causes,
          organicTreatment: diseaseDetail.organicTreatment,
          chemicalTreatment: diseaseDetail.chemicalTreatment,
          recommendedPesticides: diseaseDetail.recommendedPesticides,
          fertilizers: diseaseDetail.fertilizers,
          prevention: diseaseDetail.prevention,
          recoveryTime: diseaseDetail.recoveryTime
        });
      }
    }, 1800);
  });
}
