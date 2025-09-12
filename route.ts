import express, { Request, Response } from "express";
import bodyParser from "body-parser";
import dotenv from "dotenv";

// Import your functions
import { initialize,createUserDID, issueCredential, getCredentialsOwnedByDID } from "./index";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());

// Health check
app.get("/", (req: Request, res: Response) => {
  res.send("🚀 CeroID Microservice is running!");
});

// Call identity creation
app.post("/initialize", async (req: Request, res: Response) => {
  
  try {
    const result=await initialize();
    res.json({ message: " Setup Initialized" ,
        issuerDID: result
    });
    
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: " Setup failed" });
  }
});

// Call issue credential
app.post("/create-user-did", async (req: Request, res: Response) => {
  try {
    const result=await createUserDID();
    res.json({ message: " User DID created successfully",
        did: result
     });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: " User DID creation failed" });
  }
});

app.post("/issue-cero-credential", async (req: Request, res: Response) => {
  try {
    const result=await issueCredential();
    res.json({ message: " Cero credential created successfully",
        credential: result
     });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: " Cero credential creation failed" });
  }
});

app.post("/get-credentials", async (req: Request, res: Response) => {
  try {
    const result=await getCredentialsOwnedByDID();
    res.json({ message: " Credentials fetched successfully",
      credentials: result.owned_credentials,
      userDID: result.userDID,
      
        
     });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: " Fetching credentials failed" });
  }
});





// Call proof generation
/*app.post("/proofs", async (req: Request, res: Response) => {
  try {
    const result = await generateProofs();
    res.json({ message: " Proofs generated and verified successfully", ...result });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: " Proof generation failed" });
  }
});
*/
app.listen(PORT, () => {
  console.log(`✅ Server listening at http://localhost:${PORT}`);
});
