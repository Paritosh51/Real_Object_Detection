import React from "react";
import ReactDOM from "react-dom/client";
import Webcam from "react-webcam";
import { useState,useRef,useEffect } from "react";
import * as cocoSsd from "@tensorflow-models/coco-ssd";
import '@tensorflow/tfjs';

let interval
function App() {
    const webcamRef = useRef(null);
    const canvasRef = useRef(null);
    const [loading, setLoading] =useState(true);
    const [detectionMap, setDetectionMap] = useState({});
    useEffect(() => {
        runObjectDetection();
        return () =>{
            if(interval){
                 clearInterval(interval);
                }
                };
    }, []);
    
    const runObjectDetection = async () => {
         const model = await cocoSsd.load();
         setLoading(false);
  
  setInterval(() => {detect(model)}, 100);
    }
    const detect = async(model) => {
        if (webcamRef.current && webcamRef && webcamRef.current.video) {
        const video = webcamRef.current.video;
        const videoWidth = video.videoWidth;
        const videoHeight = video.videoHeight;

        canvasRef.current.width = videoWidth;
        canvasRef.current.height = videoHeight;
          const predictions = await model.detect(video);
            console.log("predictions:", predictions);
            const ctx = canvasRef.current.getContext('2d');
            drawMesh(predictions, ctx);

    }
    };
const drawMesh=(predictions,ctx) => {
    predictions.forEach((prediction) => {
        console.log(prediction);
        const [x, y, width, height] = prediction.bbox;
        const text = prediction.class;

        handleDetection(text);

        ctx.strokeStyle = 'rgba(10, 74, 13, 0.5)';
        ctx.font = '30px Arial';
        ctx.fillStyle = 'rgba(10,74,1, 0.5)';
        ctx.fillText(text, x, y);
        ctx.rect(x, y, width, height);
        ctx.stroke();
    }
    );
}
const handleDetection = (detection) => {
    let obj={...detectionMap} ||{};
    if (detectionMap?.[detection]){
        obj[detection]++;
    }
        else{
            obj[detection]=1;
        }

    
    setDetectionMap(obj);

    if((obj["person"]) && obj["person"] > 1)
        {
        alert("Another Person Detected");
        }
        if(detection==="cell phone")
        {
        alert("Cellphone Detected");
    }
        

}
    return (
        <>

        <i style={{fontSize:'50px',marginLeft:'350px',marginTop:'30px',position:'absolute'}}className="fa-solid fa-arrows-down-to-people"></i> <h1>Real-Time-Object-Detection</h1><i style={{fontSize:'50px',marginLeft:'1070px',marginTop:'-60px',position:'absolute'}}className="fa-solid fa-arrows-down-to-people"></i>
        <div className="main">
        
        {loading?<span>loading Model.......</span>:""}
        <div className="realTime"> 
        <Webcam  ref={webcamRef}/>
        <canvas ref={canvasRef}/>
         </div>
        </div>
        </>
        );
    
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />)

