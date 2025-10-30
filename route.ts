import express, { Request, Response } from "express";
import bodyParser from "body-parser";
import dotenv from "dotenv";

// Import your functions
import { initialize, createUserDID, issueCredential, getCredentialsOwnedByDID, generateProofs } from "./index";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());

// Health check
app.get("/", (req: Request, res: Response) => {
  res.send("Academic Credentials Microservice is running!");
});

// Call identity creation
app.post("/initialize", async (req: Request, res: Response) => {
  
  try {
    console.log('\n API CALL: /initialize');
    const result = await initialize();
    const response = { 
      success: true,
      message: " Academic Credentials System Initialized Successfully",
      data: {
        issuerDID: result.issuerDID,
        timestamp: new Date().toISOString()
      }
    };
    console.log('\n API RESPONSE:');
    console.log(JSON.stringify(response, null, 2));
    res.json(response);
    
  } catch (error) {
    console.error('\n INITIALIZATION ERROR:', error);
    res.status(500).json({ 
      success: false,
      error: "System initialization failed",
      timestamp: new Date().toISOString()
    });
  }
});

// Call issue credential
app.post("/create-user-did", async (req: Request, res: Response) => {
  try {
    console.log('\n API CALL: /create-user-did');
    const result = await createUserDID();
    const response = {
      success: true,
      message: " User DID Created Successfully",
      data: {
        userDID: result.userDID,
        timestamp: new Date().toISOString()
      }
    };
    console.log('\n API RESPONSE:');
    console.log(JSON.stringify(response, null, 2));
    res.json(response);
  } catch (error) {
    console.error('\n USER DID CREATION ERROR:', error);
    res.status(500).json({ 
      success: false,
      error: "User DID creation failed",
      timestamp: new Date().toISOString()
    });
  }
});

app.post("/issue-academic-credential", async (req: Request, res: Response) => {
  try {
    console.log('\n API CALL: /issue-academic-credential');
    const result = await issueCredential();
    const response = {
      success: true,
      message: " Academic Credential Issued Successfully",
      data: {
        credentialSubject: result.issued_credential,
        timestamp: new Date().toISOString()
      }
    };
    console.log('\n API RESPONSE:');
    console.log(JSON.stringify(response, null, 2));
    res.json(response);
  } catch (error) {
    console.error('\n CREDENTIAL ISSUANCE ERROR:', error);
    res.status(500).json({ 
      success: false,
      error: "Academic credential creation failed",
      timestamp: new Date().toISOString()
    });
  }
});

app.post("/generate-proofs", async (req: Request, res: Response) => {
  try {
    console.log('\n API CALL: /generate-proofs');
    const result = await generateProofs();
    const response = {
      success: true,
      message: " ZK Proofs Generated Successfully",
      data: {
        generatedProof: result.generatedProof,
        isValid: result.isValid,
        timestamp: new Date().toISOString()
      }
    };
    console.log('\n API RESPONSE:');
    console.log(JSON.stringify(response, null, 2));
    res.json(response);
  } catch (error) {
    console.error('\n PROOF GENERATION ERROR:', error);
    res.status(500).json({ 
      success: false,
      error: "Generating ZK proofs failed",
      timestamp: new Date().toISOString()
    });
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
  console.log('\n ===============================================');
  console.log('    ACADEMIC CREDENTIALS MICROSERVICE');
  console.log(' ===============================================');
  console.log(` Server running at: http://localhost:${PORT}`);
  console.log(' Available endpoints:');
  console.log('   GET  /                           - Health check');
  console.log('   POST /initialize                 - Initialize system');
  console.log('   POST /create-user-did            - Create user DID');
  console.log('   POST /issue-academic-credential  - Issue credential');
  console.log('   POST /get-academic-credentials   - Get credentials');
  console.log('   POST /generate-proofs           - Generate ZK proofs');
  console.log(' ===============================================\n');
});
