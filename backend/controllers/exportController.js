// const{
//     Document,
//     Packer,
//     Paragraph,
//     TextRun,
//     HeadingLevel,
//     AlignmentType,
//     UnderlineType,
//     ImageRun,
//     Spacing,
// } = require("docx");
// const PDFDocument = require("pdfkit");
// const MarkdownIt = require("markdown-it");
// const Book = require("../models/Book");
// const fs = require("fs");
// const path = require("path");   
// const { title } = require("process");
// const { head } = require("../routes/aiRoutes");
// const e = require("express");
// const md = new MarkdownIt();

// const DOCX_STYLES = {
//     fonts:{
//         body:"Charter",
//         heading:"Inter",
//     },
//     sizes:{
//         title:32,
//         subtitle:20,
//         author:18,
//         chapterTitle:24,
//         h1:20,
//         h2:18,
//         h3:16,
//         body:12,
//     },
//     Spacing:{
//         paragraphBefore:200,
//         paragraphAfter:200,
//         chapterBefore:400,
//         chapterAfter:300,
//         headingBefore:300,
//         headingAfter:150,
//     },
// };

// //process markdown content to docx paragraphs
// const processMarkdownToDocx = (markdown) => {
//     const tokens = md.parse(markdown, {});
//     const paragraphs =[];
//     let inlist = false;
//     let listLevel =0;
//     let orderedCounter =[];

//     for(let i=0; i<tokens.length; i++){
//         const token = tokens[i];

//         try{
//             if(token.type ==="heading_open"){
//                 const level = parseInt(token.tag.substring(1),10);
//                 const nextToken = tokens[i+1];

//                 if(nextToken && nextToken.type ==="inline"){
//                     let HeadingLevel;
//                     let fontSize;

//                     switch(level){
//                         case 1:
//                             HeadingLevel = HeadingLevel.HEADING_1;
//                             fontSize = DOCX_STYLES.sizes.h1;
//                             break;
//                         case 2:
//                             HeadingLevel = HeadingLevel.HEADING_2;
//                             fontSize = DOCX_STYLES.sizes.h2;
//                             break;
//                         case 3:
//                             HeadingLevel = HeadingLevel.HEADING_3;
//                             fontSize = DOCX_STYLES.sizes.h3;
//                             break;
//                         default:
//                             HeadingLevel = HeadingLevel.HEADING_3;
//                             fontSize = DOCX_STYLES.sizes.h3;
//                     }
//                     paragraphs.push(
//                         new Paragraph({
//                             text:nextToken.content,
//                             heading:HeadingLevel,
//                             spacing:{
//                                 before:DOCX_STYLES.Spacing.headingBefore,
//                                 after:DOCX_STYLES.Spacing.headingAfter,
//                             },
//                             style:{
//                                 font:DOCX_STYLES.fonts.heading,
//                                 size:fontSize *2,
//                             },
//                         })
//                     );
//                     i+=2; //skip next tokens
//                 }
//             } else if(token.type ==="paragraph_open"){
//                 const nextToken = tokens[i+1];
//                 if(nextToken && nextToken.type ==="inline" && nextToken.content){
//                     const textRuns = processInlineContent(nextToken.children);

//                     if (textRuns.length >0){
//                         paragraphs.push(
//                             new Paragraph({
//                                 children:textRuns,
//                                 spacing:{
//                                     before:DOCX_STYLES.Spacing.paragraphBefore,
//                                     after:DOCX_STYLES.Spacing.paragraphAfter,
//                                     line:240,
//                                 },
//                                 alignment:AlignmentType.JUSTIFIED,
//                             })
//                         );
//                     }
//                     i+=2; //skip next tokens
//                 }
//                 else if(token.type ==="bullet_list_open"){
//                     inlist = true;
//                     listType ="bullet";
//                 }
//                 else if(token.type ==="ordered_list_close"){
//                     inlist = false;
//                     listType =null;
//                 }

//                 //add spacing after list
//                 paragraphs.push(
//                     new Paragraph({
//                         text:"",
//                         spacing:{
//                             after:100,
//                         },
//                     })
//                 );
//             }else if(token.type ==="list_item_open"){
//                 inlist = false;
//                 listType = "ordered";
//                 orderedCounter =1;
//             }
//             else if(token.type ==="list_item_close"){
//                 inList = false;
//                 listType =null;
//                 orderedCounter =1;
//                 paragraphs.push(
//                     new Paragraph({
//                         text:"",
//                         spacing:{
//                             after:100,
//                         },
//                     })
//                 );
//             }else if(token,type === "list_item_open"){
//                 const nextToken = tokens[i+1];

//                 if(nextToken && nextToken.type ==="paragraph_open"){
//                     const contentToken = tokens[i+2];

//                     if(
//                         inlineToken &&
//                         inlineToken.type ==="inline" &&
//                         inlineToken.children
//                     ){
//                         const textRuns = processInlineContent(inlineToken.children);

//                         let bulletText ="";
//                         if(listType ==="bullet"){
//                             bulletText=".";
//                         } else if(listType ==="ordered"){
//                             bulletText =`${orderedCounter}.`;
//                             orderedCounter++;
//                         }
//                         paragraphs.push(
//                             new Paragraph({
//                                 children:[
//                                     new TextRun({
//                                         text:bulletText,
//                                         font:DOCX_STYLES.fonts.body,
//                                     }),
//                                     ...textRuns,
//                                 ],
//                                 spacing:{
//                                     before:50,
//                                     after:50
//                                 },
//                                 indent:{
//                                     left:720,
//                                 },
//                             })
//                     );
//                     i+=4; //skip paragraph_open, inline, paragraph_close, list_item_close
//                 }
//             }
//         }else if(token.type ==="blockquote_open"){
//             //Find the blockquote content
//             const nextToken =token[i+1];
//             if(nextToken && nextToken.type ==="paragraph_open"){
//                 const contentToken = tokens[i+2];
//                 if(inlineToken && inlineToken.type ==="inline"){
//                     paragraphs.push(
//                         new Paragraph({
//                             children:[
//                                 new TextRun({
//                                     text:contentToken.content,
//                                     italics:true,
//                                     color:"666666",
//                                     font:DOCX_STYLES.fonts.body,
//                                 }),
//                             ],
//                             spacing:{
//                                 before:200,
//                                 after:200,
//                             },
//                             indent:{
//                                 left:720,
//                             },
//                             alignment:AlignmentType.JUSTIFIED,
//                             border:{
//                                 left:{
//                                     color:"4F46E5",
//                                     space:1,
//                                     style:"single",
//                                     size:24,
//                                 },
//                             },
//                         })
//                     );
//                     i+=4;
//                 }
//             }
//         }else if(token.type ==="code_block" || token.type ==="fence"){
//             paragraphs.push(
//                 new Paragraph({
//                     children:[
//                         new TextRun({
//                             text:token.content,
//                             font:"Courier New",
//                             size:20,
//                             color:"333333",
//                         }),
//                     ],
//                     spacing:{
//                         before:200,
//                         after:200,
//                     },
//                     shading:{
//                         fill:"F5F5F5",
//                     },
//                 })
//             );
//         }else if(token.type ==="hr"){
//             paragraphs.push(
//                 new Paragraph({
//                     text:"",
//                     border:{
//                         bottom:{
//                             color:"CCCCCC",
//                             space:1,
//                             size:6,
//                             style:"single",
//                         },
//                     },
//                     spacing:{   
//                         before:200,
//                         after:200,
//                     },
//                 })
//             );
//         }
//     } catch (tokenError){
//         console.error("Error processing token:", token.type, tokenError );
//         continue;
//     }
//     }
//     return paragraphs;
// };

// //process inline content to text runs
// const processInlineContent = (children) => {
//     const textRuns =[];
//     let currentFormatting ={bold:false, italics:false};
//     let textBuffer ="";

//     const flushBuffer = () => {
//         if(textBuffer.trim()){
//             textRuns.push(
//                 new TextRun({
//                     text:textBuffer,
//                     bold:currentFormatting.bold,    
//                     italics:currentFormatting.italics,
//                     font:DOCX_STYLES.fonts.body,
//                     size:DOCX_STYLES.sizes.body *2,
//                 })
//             );
//             textBuffer ="";
//         }
//     };
//     children.forEach((child) => {
//         if(child.type==="strong_open"){
//             flushBuffer();
//             currentFormatting.bold = true;
//         }else if(child.type==="strong_close"){
//             flushBuffer();
//             currentFormatting.bold = false;
//         }else if(child.type==="em_open"){
//             flushBuffer();
//             currentFormatting.italics = true;
//         }else if(child.type==="em_close"){
//             flushBuffer();
//             currentFormatting.italics = false;
//         }else if(child.type==="text"){
//             textBuffer += child.content;
//         }
//     });
//     flushBuffer();
//     return textRuns;
// };

// const exportAsDocument = async(req, res) => {
//     try {
//         const book = await Book.findById(req.params.id);

//         if(!book){
//             return res.status(404).json({message:"Book not found"});
//         }
//         if(book.userId.toString()!== req.user._id.toString()){
//             return res.status(401).json({message:"Not authorized"});
//     }
//     const sections=[];

//     if (book.coverImage && book.coverImage.includes("pravatar")) {
//         const imagepath =book.coverImage.substring(1);

//         try{
//             if(fs.existsSync(imagepath)){
//                 const imageBuffer = fs.readFileSync(imagepath);

//             coverPage.push(
//                 new Paragraph({
//                     text:"",
//                     spacing:{before:1000},
//             })
//         );
//         coverPage.push(
//             new Paragraph({
//                 children:[
//                     new ImageRun({
//                         data:imageBuffer,
//                         transformation:{
//                             width:400,
//                             height:550,
//                         },
//                     }),
//                 ],
//                 alignment:AlignmentType.CENTER,
//                 spacing:{before:200,after:400},
//             })
//         );
//         //page break after cover
//         coverPage.push(
//             new Paragraph({
//                 text:"",
//                 pageBreakBefore:true,
//             })
//         );
//     }
// }catch(imgErr){
//     console.error(`could not embed image: ${imagePath}`,imgErr);
// }
//     }

//     sections.push(...coverPage);

//     //Title Page
//     const titlePage =[];

//     titlePage.push(
//         new Paragraph({
//             children:[
//                 new TextRun({
//                     text:book.title,
//                     bold:true,
//                     size:DOCX_STYLES.sizes.title *2,
//                     font:DOCX_STYLES.fonts.heading,
//                     color:"1A202C",
//                 }),
//             ],
//             alignment:AlignmentType.CENTER,
//             spacing:{before:2000, after:400},
//         })
//     );

//     //subtitle if exists
//     if(book.subtitle && book.subtitle.trim()){
//         titlePage.push(
//             new Paragraph({
//                 children:[
//                     new TextRun({
//                         text:book.subtitle,
//                         font:DOCX_STYLES.fonts.heading,
//                         size:DOCX_STYLES.sizes.subtitle *2,
//                         color:"4A5568",
//                     }),
//                 ],
//                 alignment:AlignmentType.CENTER,
//                 spacing:{after:400},
//             })
//         );
//     }

//     //author
//     titlePage.push(
//         new Paragraph({
//             children:[
//                 new TextRun({
//                     text:`by ${book.author}`,
//                     font:DOCX_STYLES.fonts.heading,
//                     size:DOCX_STYLES.sizes.author *2,
//                     color:"2D3748",

//                 }),
//             ],
//             alignment:AlignmentType.CENTER,
//             spacing:{after:200},
//         })
//     );

//     //Decorative line
//     titlePage.push(
//         new Paragraph({
//             text:"",
//             border:{
//                 bottom:{
//                     color:"4F46E5",
//                     space:1,
//                     size:12,
//                     style:"single",
//                 },
//             },
//             alignment:AlignmentType.CENTER,
//             spacing:{before:400},
//         })
//     );

//     sections.push(...titlePage);

//     //process chapters
//     book.chapters.forEach((chapter, index) => {
//         try{
//             //page break before each chapter except first
//             if(index >0){
//                 sections.push(
//                     new Paragraph({
//                         text:"",
//                         pageBreakBefore:true,
//                     })
//                 );
//             }

//             //chapter title
//             sections.push(
//                 new Paragraph({
//                     children:[
//                         new TextRun({
//                             text:chapter.title,
//                             bold:true,
//                             size:DOCX_STYLES.sizes.chapterTitle *2,
//                             font:DOCX_STYLES.fonts.heading,
//                             color:"1A202C",
//                         }),
//                     ],
//                     spacing:{
//                         before:DOCX_STYLES.Spacing.chapterBefore,
//                         after:DOCX_STYLES.Spacing.chapterAfter,
//                     },
//                 })
//             );
//             //chapter content

//             const contentParagraphs = processMarkdownToDocx(chapter.content ||"");
//             sections.push(...contentParagraphs);
//         }
//         catch(chapterErr){
//             console.error(`Error processing chapter ${index}:`, chapterError);
//         }
//     });

//     const doc = new Document({
//         sections:[
//             {
//                 properties:{
//                     page:{
//                         margin:{
//                             top:1440,
//                             right:1440,
//                             bottom:1440,
//                             left:1440,
//                     },
//                 },
//             },
//             children:sections,
//         },
//     ],
// });

// //generate the docx buffer
// const buffer = await Packer.toBuffer(doc);

// //send the document
// res.setHeader(
//     "Content-Type",
//     "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
// );
// res.setHeader(
//     "Content-Disposition",
//     `attachment; filename="${book.title.replace(/[^a-zA-Z0-9]/g,"_")}.docx"`
// );
// res.setHeader("Content-Length", buffer.length);
// res.send(buffer);
// } catch (error) {
//     console.error("Error exporting document:", error);
//     if(!res.headersSent){
//         res.status(500).json({
//             message:"server error during document export",
//             error:error.message,
//         });
//     }
// }
// };

// //Typography configuration for PDF
// const TYPOGRAPHY = {
//     fonts:{
//         serif:"Times-Roman",
//         serifBold:"Times-Bold",
//         serifItalics:"Times-Italic",
//         sans:"Helvetica",
//         sansBold:"Helvetica-Bold",
//         sansOblique:"Helvetica-Oblique",
//     },
//     sizes:{
//         title:32,
//         author:16,
//         chapterTitle:20,
//         h1:18,
//         h2:16,
//         h3:14,
//         body:11,
//         caption:9,
//     },
//     spacing:{
//         ParagraphsSpacing:12,
//         chapterSpacing:24,
//         headingSpacing:{before:16, after:8},
//         listSpacing:6,
//     },
//     colors:{
//         text:"#333333",
//         heading:"#1A1A1A",
//         accent:"#4F46E5",
//     },
// };  

// const renderInlineTokens=(doc,token,PDFDocument.options)=>{
//     if(!tokens || tokens.length ===0)return;

//     const baseOptions ={
//         align:options.align ||"justify",
//         indent:options.indent ||0,
//         lineGap:options.lineGap ||2,
//     };

//     let currentFont = TYPOGRAPHY.fonts.serif;
//     let textBuffer ="";

//     const flushBuffer = () => {
//         if(textBuffer){
//             doc
//             .font(currentFont)
//             .text(textBuffer,{
//                 ...baseOptions,
//                 continued:true,
//             });
//             textBuffer ="";
//         }
//     };

//     for(let i=0; i<tokens.length; i++){
//         const token = tokens[i];

//         if(token.type ==="text"){
//             textBuffer += token.content;
//         }
//         else if(token.type ==="strong_open"){
//             flushBuffer();
//             currentFont = TYPOGRAPHY.fonts.serifBold;
//         } else if(token.type ==="strong_close"){
//             flushBuffer();
//             currentFont = TYPOGRAPHY.fonts.serif;
//         } else if(token.type ==="em_open"){
//             flushBuffer();
//             currentFont = TYPOGRAPHY.fonts.serifItalics;
//         } else if(token.type ==="em_close"){
//             flushBuffer();
//             currentFont = TYPOGRAPHY.fonts.serif;
//         }else if(token.type ==="code_inline"){
//             flushBuffer();
//             doc
//             .font("Courier")
//             .text(token.content,{
//                 ...baseOptions,
//                 continued:true,
//             });
//             doc .font(currentFont);
//         }
//     }
//     if(textBuffer){
//         doc
//         .font(currentFont)
//         .text(textBuffer,{
//             ...baseOptions,
//             continued:false,
//         });
//     }else{
//         doc.text("",{continued:false});
//     }
// };

// const renderMarkdownToPDF = (doc, markdown) => {
//     if(!markdown || !markdown.trim()==="") return;

//     const tokens = md.parse(markdown,{});
//     let inList = false;
//     let listType =null;
//     let orderedCounter =1;

//     for(let i=0; i<tokens.length; i++){
//         const token = tokens[i];

//         try{
//             if (token.type ==="heading_open"){
//                 const level = parseInt(token.tag.substring(1),10);
//                 let fontSize;

//                 switch(level){
//                     case 1:
//                         fontSize = TYPOGRAPHY.sizes.h1; 
//                         break;
//                     case 2:
//                         fontSize = TYPOGRAPHY.sizes.h2;
//                         break;
//                     case 3:
//                         fontSize = TYPOGRAPHY.sizes.h3;
//                         break;
//                     default:
//                         fontSize = TYPOGRAPHY.sizes.h3;
//                 }
//                 doc.moveDown(
//                     TYPOGRAPHY.spacing.headingSpacing.before / TYPOGRAPHY.sizes.body
//                 );

//                 doc
//                 .font(TYPOGRAPHY.fonts.sansBold)
//                 .fontSize(fontSize)
//                 .fillColor(TYPOGRAPHY.colors.heading);
//             }
//         }
//     };
// }

    


// const exportAsPDF = async(req, res) => {
//     try{
//         const book = await Book.findById(req.params.id);

//         if(!book){
//             return res.status(404).json({message:"Book not found"});
//         }
//         if(book.userId.toString()!== req.user._id.toString()){
//             return res.status(401).json({message:"Not authorized"});
//         }

//         //Create PDF document
//         const doc = new PDFDocument({
//             margin:{
//                 top:72,
//                 bottom:72,
//                 left:72,
//                 right:72,
//             },
//             bufferPages:true,
//             autoFirstPage:false,
//         });

//         //Set response headers
//         res.setHeader("Content-Type","application/pdf");
//         res.setHeader(
//             "Content-Disposition",
//             `attachment; filename="${book.title.replace(/[^a-zA-Z0-9]/g,"_")}.pdf"`
//         );

//         doc.pipe(res);
        
//         //Add cover page if exists
//         if(book.coverImage && book.coverImage.includes("pravatar")){
//             const imagePath =book.coverImage.substring(1);
//             try{
//                 if(fs.existsSync(imagePath)){
//                     const pageWidth = doc.page.width - doc.page.margins.left - doc.page.margins.right;
//                     const pageHeight = doc.page.height - doc.page.margins.top - doc.page.margins.bottom;

//                     doc.image(imagePath, doc.page.margins.left, doc.page.margins.top, {
//                         fit:[pageWidth*0.8, pageHeight*0.8],
//                         align:"center",
//                         valign:"center",
//                     });
//                     doc.addPage();
//                 }
// }catch(imgErr){
//     console.error(`Could not embed image: ${imagePath}`, imgErr);
// }
//         }
//         //Title Page
//         doc
//         .font(TYPOGRAPHY.fonts.sansBold)
//         .fontSize(DOCX_STYLES.sizes.title)
//         .fillColor(TYPOGRAPHY.colors.heading)
//         .text(book.title, {
//             align:"center",
//         })
//         .moveDown(2);

//         if(book.subtitle && book.subtitle.trim()){
//             doc
//             .font(TYPOGRAPHY.fonts.sans)
//             .fontSize(TYPOGRAPHY.sizes.h2)
//             .fillColor(TYPOGRAPHY.colors.text)
//             .text(book.subtitle, {
//                 align:"center",
//             })
//             .moveDown(1);
//         }
//         doc
//         .font(TYPOGRAPHY.fonts.sans)
//         .fontSize(DOCX_STYLES.sizes.author)
//         .fillColor(TYPOGRAPHY.colors.text)
//         .text(`by ${book.author}`, {
//             align:"center",
//         });

//         //process chapters
//         if(book.chapters && book.chapters.length >0){
//             book.chapters.forEach((chapter, index) => {
//                 try{
//                     doc.addPage();

//                     //chapter title
//                     doc
//                     .font(TYPOGRAPHY.fonts.sansBold)
//                     .fontSize(TYPOGRAPHY.sizes.chapterTitle)
//                     .fillColor(TYPOGRAPHY.colors.heading)
//                     .text(chapter.title || `Chapter ${index +1}`, {
//                         align:"left",
//                     });

//                     doc.moveDown(
//                         TYPOGRAPHY.spacing.chapterSpacing / TYPOGRAPHY.size.body
//                     );

//                     //chapter content
//                     if(chapter.content && chapter.content.trim()){
//                         renderMarkdownToPDF(doc, chapter.content);
//                     }
//                 }catch(chapterErr){
//                     console.error(`Error processing chapter ${index}:`, chapterError);
//                 }
//             });
//         }

//         //Finalize PDF
//         doc.end();
//     } catch (error) {
//         console.error("Error exporting PDF:", error);
//         if(!res.headersSent){
//             res.status(500).json({
//                 message:"Server error during PDF export",
//                 error:error.message,
//             });
//         }
//     }
// };

// module.exports = {
//     exportAsPDF,
//     exportAsDocument,
// };

// exports/bookExport.js
const {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel: DocxHeadingLevel,
  AlignmentType,
  ImageRun,
} = require("docx");
const PDFDocument = require("pdfkit");
const MarkdownIt = require("markdown-it");
const Book = require("../models/Book");
const fs = require("fs");
const path = require("path");

const md = new MarkdownIt();

const DOCX_STYLES = {
  fonts: {
    body: "Charter",
    heading: "Inter",
  },
  sizes: {
    title: 32,
    subtitle: 20,
    author: 18,
    chapterTitle: 24,
    h1: 20,
    h2: 18,
    h3: 16,
    body: 12,
  },
  spacing: {
    paragraphBefore: 200,
    paragraphAfter: 200,
    chapterBefore: 400,
    chapterAfter: 300,
    headingBefore: 300,
    headingAfter: 150,
  },
};

// -- Helpers: convert inline tokens to docx TextRuns
const processInlineContent = (children) => {
  const textRuns = [];
  let currentFormatting = { bold: false, italics: false };
  let textBuffer = "";

  const flushBuffer = () => {
    if (textBuffer.length) {
      textRuns.push(
        new TextRun({
          text: textBuffer,
          bold: currentFormatting.bold,
          italics: currentFormatting.italics,
          font: DOCX_STYLES.fonts.body,
          size: DOCX_STYLES.sizes.body * 2, // docx expects half-points
        })
      );
      textBuffer = "";
    }
  };

  for (const child of children || []) {
    if (child.type === "strong_open") {
      flushBuffer();
      currentFormatting.bold = true;
    } else if (child.type === "strong_close") {
      flushBuffer();
      currentFormatting.bold = false;
    } else if (child.type === "em_open") {
      flushBuffer();
      currentFormatting.italics = true;
    } else if (child.type === "em_close") {
      flushBuffer();
      currentFormatting.italics = false;
    } else if (child.type === "code_inline") {
      flushBuffer();
      textRuns.push(
        new TextRun({
          text: child.content,
          font: "Courier New",
          size: DOCX_STYLES.sizes.body * 2,
        })
      );
    } else if (child.type === "text") {
      textBuffer += child.content;
    }
  }

  flushBuffer();
  return textRuns;
};

// -- Process markdown tokens into an array of docx Paragraphs
const processMarkdownToDocx = (markdown) => {
  if (!markdown || !markdown.trim()) return [];

  const tokens = md.parse(markdown, {});
  const paragraphs = [];
  let listType = null; // "bullet" | "ordered"
  let orderedCounter = 1;

  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];

    try {
      if (token.type === "heading_open") {
        const level = parseInt(token.tag.substring(1), 10);
        const inline = tokens[i + 1];
        if (inline && inline.type === "inline") {
          let headingEnum = DocxHeadingLevel.HEADING_3;
          let fontSize = DOCX_STYLES.sizes.h3;
          if (level === 1) {
            headingEnum = DocxHeadingLevel.HEADING_1;
            fontSize = DOCX_STYLES.sizes.h1;
          } else if (level === 2) {
            headingEnum = DocxHeadingLevel.HEADING_2;
            fontSize = DOCX_STYLES.sizes.h2;
          }
          paragraphs.push(
            new Paragraph({
              text: inline.content,
              heading: headingEnum,
              spacing: {
                before: DOCX_STYLES.spacing.headingBefore,
                after: DOCX_STYLES.spacing.headingAfter,
              },
              style: {
                font: DOCX_STYLES.fonts.heading,
                size: fontSize * 2,
              },
            })
          );
          i += 1; // skip the inline token
        }
      } else if (token.type === "paragraph_open") {
        const inline = tokens[i + 1];
        if (inline && inline.type === "inline" && inline.content) {
          const textRuns = processInlineContent(inline.children);
          if (textRuns.length > 0) {
            paragraphs.push(
              new Paragraph({
                children: textRuns,
                spacing: {
                  before: DOCX_STYLES.spacing.paragraphBefore,
                  after: DOCX_STYLES.spacing.paragraphAfter,
                  line: 240,
                },
                alignment: AlignmentType.JUSTIFIED,
              })
            );
          }
          i += 1; // skip inline
        }
      } else if (token.type === "bullet_list_open") {
        listType = "bullet";
        orderedCounter = 1;
      } else if (token.type === "ordered_list_open") {
        listType = "ordered";
        orderedCounter = 1;
      } else if (token.type === "bullet_list_close" || token.type === "ordered_list_close") {
        // add small spacing after list
        listType = null;
        paragraphs.push(
          new Paragraph({
            text: "",
            spacing: { after: 100 },
          })
        );
      } else if (token.type === "list_item_open") {
        // find inline token inside this list item
        // typical structure: list_item_open, paragraph_open, inline, paragraph_close, list_item_close
        let j = i + 1;
        let foundInline = null;
        while (j < tokens.length && tokens[j].type !== "list_item_close") {
          if (tokens[j].type === "inline") {
            foundInline = tokens[j];
            break;
          }
          j++;
        }
        const inline = foundInline;
        if (inline) {
          const textRuns = processInlineContent(inline.children);
          let bulletText = "";
          if (listType === "bullet") {
            bulletText = "• ";
          } else if (listType === "ordered") {
            bulletText = `${orderedCounter}. `;
            orderedCounter++;
          }
          paragraphs.push(
            new Paragraph({
              children: [
                new TextRun({ text: bulletText, font: DOCX_STYLES.fonts.body }),
                ...textRuns,
              ],
              spacing: { before: 50, after: 50 },
              indent: { left: 720 },
            })
          );
        }
      } else if (token.type === "blockquote_open") {
        // find inline content inside blockquote
        let j = i + 1;
        let inline = null;
        while (j < tokens.length && tokens[j].type !== "blockquote_close") {
          if (tokens[j].type === "inline") {
            inline = tokens[j];
            break;
          }
          j++;
        }
        if (inline) {
          paragraphs.push(
            new Paragraph({
              children: [
                new TextRun({
                  text: inline.content,
                  italics: true,
                  color: "666666",
                  font: DOCX_STYLES.fonts.body,
                }),
              ],
              spacing: {
                before: 200,
                after: 200,
              },
              indent: { left: 720 },
              alignment: AlignmentType.JUSTIFIED,
              // docx border object uses 'border', keep simple
              border: {
                left: {
                  color: "4F46E5",
                  space: 1,
                  style: "single",
                  size: 24,
                },
              },
            })
          );
        }
      } else if (token.type === "fence" || token.type === "code_block") {
        paragraphs.push(
          new Paragraph({
            children: [
              new TextRun({
                text: token.content,
                font: "Courier New",
                size: 20,
                color: "333333",
              }),
            ],
            spacing: {
              before: 200,
              after: 200,
            },
            shading: {
              fill: "F5F5F5",
            },
          })
        );
      } else if (token.type === "hr") {
        paragraphs.push(
          new Paragraph({
            text: "",
            border: {
              bottom: {
                color: "CCCCCC",
                space: 1,
                size: 6,
                style: "single",
              },
            },
            spacing: {
              before: 200,
              after: 200,
            },
          })
        );
      }
    } catch (tokenError) {
      console.error("Error processing token:", token.type, tokenError);
      // continue processing other tokens
    }
  } // for tokens

  return paragraphs;
};

// -- Export as DOCX
const exportAsDocument = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }
    if (book.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    const sections = [];
    const docChildren = [];

    // Cover page (if exists and local file)
    const coverPage = [];
    if (book.coverImage && book.coverImage.includes("pravatar")) {
      const imagePath = book.coverImage.startsWith("/") ? book.coverImage.substring(1) : book.coverImage;
      try {
        if (fs.existsSync(imagePath)) {
          const imageBuffer = fs.readFileSync(imagePath);
          coverPage.push(new Paragraph({ text: "", spacing: { before: 1000 } }));
          coverPage.push(
            new Paragraph({
              children: [
                new ImageRun({
                  data: imageBuffer,
                  transformation: { width: 400, height: 550 },
                }),
              ],
              alignment: AlignmentType.CENTER,
              spacing: { before: 200, after: 400 },
            })
          );
          coverPage.push(new Paragraph({ text: "", pageBreakBefore: true }));
        }
      } catch (imgErr) {
        console.error(`could not embed image: ${imagePath}`, imgErr);
      }
    }
    docChildren.push(...coverPage);

    // Title page
    const titlePage = [];
    titlePage.push(
      new Paragraph({
        children: [
          new TextRun({
            text: book.title || "",
            bold: true,
            size: DOCX_STYLES.sizes.title * 2,
            font: DOCX_STYLES.fonts.heading,
            color: "1A202C",
          }),
        ],
        alignment: AlignmentType.CENTER,
        spacing: { before: 2000, after: 400 },
      })
    );

    if (book.subtitle && book.subtitle.trim()) {
      titlePage.push(
        new Paragraph({
          children: [
            new TextRun({
              text: book.subtitle,
              font: DOCX_STYLES.fonts.heading,
              size: DOCX_STYLES.sizes.subtitle * 2,
              color: "4A5568",
            }),
          ],
          alignment: AlignmentType.CENTER,
          spacing: { after: 400 },
        })
      );
    }

    titlePage.push(
      new Paragraph({
        children: [
          new TextRun({
            text: `by ${book.author || "Unknown"}`,
            font: DOCX_STYLES.fonts.heading,
            size: DOCX_STYLES.sizes.author * 2,
            color: "2D3748",
          }),
        ],
        alignment: AlignmentType.CENTER,
        spacing: { after: 200 },
      })
    );

    titlePage.push(
      new Paragraph({
        text: "",
        border: {
          bottom: {
            color: "4F46E5",
            space: 1,
            size: 12,
            style: "single",
          },
        },
        alignment: AlignmentType.CENTER,
        spacing: { before: 400 },
      })
    );

    docChildren.push(...titlePage);

    // Chapters
    (book.chapters || []).forEach((chapter, index) => {
      try {
        if (index > 0) {
          docChildren.push(new Paragraph({ text: "", pageBreakBefore: true }));
        }

        docChildren.push(
          new Paragraph({
            children: [
              new TextRun({
                text: chapter.title || `Chapter ${index + 1}`,
                bold: true,
                size: DOCX_STYLES.sizes.chapterTitle * 2,
                font: DOCX_STYLES.fonts.heading,
                color: "1A202C",
              }),
            ],
            spacing: {
              before: DOCX_STYLES.spacing.chapterBefore,
              after: DOCX_STYLES.spacing.chapterAfter,
            },
          })
        );

        const contentParagraphs = processMarkdownToDocx(chapter.content || "");
        docChildren.push(...contentParagraphs);
      } catch (chapterErr) {
        console.error(`Error processing chapter ${index}:`, chapterErr);
      }
    });

    const doc = new Document({
      sections: [
        {
          properties: {
            page: {
              margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 },
            },
          },
          children: docChildren,
        },
      ],
    });

    const buffer = await Packer.toBuffer(doc);

    res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.wordprocessingml.document");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${(book.title || "book").replace(/[^a-zA-Z0-9]/g, "_")}.docx"`
    );
    res.setHeader("Content-Length", buffer.length);
    res.send(buffer);
  } catch (error) {
    console.error("Error exporting document:", error);
    if (!res.headersSent) {
      res.status(500).json({
        message: "server error during document export",
        error: error.message,
      });
    }
  }
};

// ---------------- PDF rendering helpers ----------------

const TYPOGRAPHY = {
  fonts: {
    serif: "Times-Roman",
    serifBold: "Times-Bold",
    serifItalics: "Times-Italic",
    sans: "Helvetica",
    sansBold: "Helvetica-Bold",
  },
  sizes: {
    title: 32,
    author: 16,
    chapterTitle: 20,
    h1: 18,
    h2: 16,
    h3: 14,
    body: 11,
    caption: 9,
  },
  spacing: {
    ParagraphsSpacing: 12,
    chapterSpacing: 24,
    headingSpacing: { before: 16, after: 8 },
    listSpacing: 6,
  },
  colors: {
    text: "#333333",
    heading: "#1A1A1A",
    accent: "#4F46E5",
  },
};

// Render inline tokens into PDF using doc.text with continued flag
const renderInlineTokens = (doc, tokens, options = {}) => {
  if (!tokens || tokens.length === 0) return;

  const baseOptions = {
    align: options.align || "justify",
    indent: options.indent || 0,
    lineGap: options.lineGap || 2,
  };

  let currentFont = TYPOGRAPHY.fonts.serif;
  let textBuffer = "";

  const flushBuffer = (continued = true) => {
    if (textBuffer) {
      doc.font(currentFont).text(textBuffer, { continued });
      textBuffer = "";
    }
  };

  for (const token of tokens) {
    if (token.type === "text") {
      textBuffer += token.content;
    } else if (token.type === "strong_open") {
      flushBuffer(true);
      currentFont = TYPOGRAPHY.fonts.serifBold;
    } else if (token.type === "strong_close") {
      flushBuffer(true);
      currentFont = TYPOGRAPHY.fonts.serif;
    } else if (token.type === "em_open") {
      flushBuffer(true);
      currentFont = TYPOGRAPHY.fonts.serifItalics;
    } else if (token.type === "em_close") {
      flushBuffer(true);
      currentFont = TYPOGRAPHY.fonts.serif;
    } else if (token.type === "code_inline") {
      flushBuffer(true);
      doc.font("Courier").text(token.content, { continued: true });
      doc.font(currentFont);
    }
  }

  // final flush (not continued)
  if (textBuffer) flushBuffer(false);
  else doc.text(""); // ensure newline if nothing buffered
};

const renderMarkdownToPDF = (doc, markdown) => {
  if (!markdown || !markdown.trim()) return;
  const tokens = md.parse(markdown, {});
  let listType = null;
  let orderedCounter = 1;

  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];
    try {
      if (token.type === "heading_open") {
        const level = parseInt(token.tag.substring(1), 10);
        const inline = tokens[i + 1];
        let fontSize = TYPOGRAPHY.sizes.h3;
        if (level === 1) fontSize = TYPOGRAPHY.sizes.h1;
        else if (level === 2) fontSize = TYPOGRAPHY.sizes.h2;

        doc.moveDown(TYPOGRAPHY.spacing.headingSpacing.before / TYPOGRAPHY.sizes.body);
        doc.font(TYPOGRAPHY.fonts.sansBold).fontSize(fontSize).fillColor(TYPOGRAPHY.colors.heading);
        if (inline && inline.type === "inline") {
          // write heading and move to next line
          doc.text(inline.content);
          doc.moveDown(TYPOGRAPHY.spacing.headingSpacing.after / TYPOGRAPHY.sizes.body);
        }
        i += 1; // skip inline
      } else if (token.type === "paragraph_open") {
        const inline = tokens[i + 1];
        if (inline && inline.type === "inline") {
          // render inline tokens
          renderInlineTokens(doc, inline.children || []);
          doc.moveDown(TYPOGRAPHY.spacing.ParagraphsSpacing / TYPOGRAPHY.sizes.body);
        }
        i += 1;
      } else if (token.type === "fence" || token.type === "code_block") {
        doc.font("Courier").fontSize(10).fillColor(TYPOGRAPHY.colors.text);
        doc.text(token.content);
        doc.moveDown(0.5);
      } else if (token.type === "bullet_list_open") {
        listType = "bullet";
        orderedCounter = 1;
      } else if (token.type === "ordered_list_open") {
        listType = "ordered";
        orderedCounter = 1;
      } else if (token.type === "list_item_open") {
        // find inline inside item
        let j = i + 1;
        let inline = null;
        while (j < tokens.length && tokens[j].type !== "list_item_close") {
          if (tokens[j].type === "inline") {
            inline = tokens[j];
            break;
          }
          j++;
        }
        if (inline) {
          const prefix = listType === "bullet" ? "• " : `${orderedCounter}. `;
          orderedCounter = listType === "ordered" ? orderedCounter + 1 : orderedCounter;
          doc.text(prefix, { continued: true });
          renderInlineTokens(doc, inline.children || []);
          doc.moveDown(TYPOGRAPHY.spacing.listSpacing / TYPOGRAPHY.sizes.body);
        }
      } else if (token.type === "blockquote_open") {
        // find inline inside blockquote
        let j = i + 1;
        let inline = null;
        while (j < tokens.length && tokens[j].type !== "blockquote_close") {
          if (tokens[j].type === "inline") {
            inline = tokens[j];
            break;
          }
          j++;
        }
        if (inline) {
          doc.font(TYPOGRAPHY.fonts.serifItalics).fontSize(TYPOGRAPHY.sizes.body).fillColor("#666666");
          renderInlineTokens(doc, inline.children || []);
          doc.moveDown(TYPOGRAPHY.spacing.ParagraphsSpacing / TYPOGRAPHY.sizes.body);
          doc.font(TYPOGRAPHY.fonts.serif).fillColor(TYPOGRAPHY.colors.text);
        }
      } else if (token.type === "hr") {
        // simple horizontal rule — draw a line
        const y = doc.y + 5;
        doc.moveTo(doc.page.margins.left, y).lineTo(doc.page.width - doc.page.margins.right, y).strokeColor("#CCCCCC").stroke();
        doc.moveDown(1);
      }
    } catch (err) {
      console.error("Error rendering token to PDF:", token.type, err);
    }
  }
};

// -- Export as PDF
const exportAsPDF = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) return res.status(404).json({ message: "Book not found" });
    if (book.userId.toString() !== req.user._id.toString()) return res.status(401).json({ message: "Not authorized" });

    const doc = new PDFDocument({
      margin: 72,
      bufferPages: true,
      autoFirstPage: false,
    });

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename="${(book.title || "book").replace(/[^a-zA-Z0-9]/g, "_")}.pdf"`);

    doc.pipe(res);

    // Add first page (cover image or title page)
    doc.addPage();

    if (book.coverImage && book.coverImage.includes("pravatar")) {
      const imagePath = book.coverImage.startsWith("/") ? book.coverImage.substring(1) : book.coverImage;
      try {
        if (fs.existsSync(imagePath)) {
          const pageWidth = doc.page.width - doc.page.margins.left - doc.page.margins.right;
          const pageHeight = doc.page.height - doc.page.margins.top - doc.page.margins.bottom;
          doc.image(imagePath, doc.page.margins.left, doc.page.margins.top, {
            fit: [pageWidth * 0.8, pageHeight * 0.8],
            align: "center",
            valign: "center",
          });
          doc.addPage();
        }
      } catch (imgErr) {
        console.error(`Could not embed image: ${imagePath}`, imgErr);
      }
    }

    doc.font(TYPOGRAPHY.fonts.sansBold).fontSize(TYPOGRAPHY.sizes.title).fillColor(TYPOGRAPHY.colors.heading).text(book.title || "", { align: "center" }).moveDown(2);

    if (book.subtitle && book.subtitle.trim()) {
      doc.font(TYPOGRAPHY.fonts.sans).fontSize(TYPOGRAPHY.sizes.h2).fillColor(TYPOGRAPHY.colors.text).text(book.subtitle, { align: "center" }).moveDown(1);
    }

    doc.font(TYPOGRAPHY.fonts.sans).fontSize(TYPOGRAPHY.sizes.author).fillColor(TYPOGRAPHY.colors.text).text(`by ${book.author || "Unknown"}`, { align: "center" });

    // Process chapters
    (book.chapters || []).forEach((chapter, index) => {
      try {
        doc.addPage();
        doc.font(TYPOGRAPHY.fonts.sansBold).fontSize(TYPOGRAPHY.sizes.chapterTitle).fillColor(TYPOGRAPHY.colors.heading).text(chapter.title || `Chapter ${index + 1}`, { align: "left" });
        doc.moveDown(TYPOGRAPHY.spacing.chapterSpacing / TYPOGRAPHY.sizes.body);
        if (chapter.content && chapter.content.trim()) {
          renderMarkdownToPDF(doc, chapter.content);
        }
      } catch (chapterErr) {
        console.error(`Error processing chapter ${index}:`, chapterErr);
      }
    });

    doc.end();
  } catch (error) {
    console.error("Error exporting PDF:", error);
    if (!res.headersSent) {
      res.status(500).json({ message: "Server error during PDF export", error: error.message });
    }
  }
};

module.exports = {
  exportAsPDF,
  exportAsDocument,   
};
