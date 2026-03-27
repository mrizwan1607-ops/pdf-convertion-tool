// Next.js PDF Tools App - Material UI Design
// Install deps:
// npm install pdf-lib file-saver @mui/material @mui/icons-material @emotion/react @emotion/styled

'use client'

import { useState } from 'react'
import { PDFDocument } from 'pdf-lib'
import { saveAs } from 'file-saver'
import { Button, Container, Typography, Grid, Card, CardContent } from '@mui/material'
import UploadFileIcon from '@mui/icons-material/UploadFile'
import MergeIcon from '@mui/icons-material/CallMerge'
import ContentCutIcon from '@mui/icons-material/ContentCut'
import CompressIcon from '@mui/icons-material/Compress'
import DescriptionIcon from '@mui/icons-material/Description'
import SlideshowIcon from '@mui/icons-material/Slideshow'

export default function Home() {
  const [files, setFiles] = useState([])

  const handleFiles = (e) => {
    setFiles(Array.from(e.target.files))
  }

  const mergePDFs = async () => {
    const mergedPdf = await PDFDocument.create()
    for (let file of files) {
      const bytes = await file.arrayBuffer()
      const pdf = await PDFDocument.load(bytes)
      const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices())
      copiedPages.forEach((page) => mergedPdf.addPage(page))
    }
    const mergedBytes = await mergedPdf.save()
    saveAs(new Blob([mergedBytes]), 'merged.pdf')
  }

  const splitPDF = async () => {
    const file = files[0]
    if (!file) return

    const bytes = await file.arrayBuffer()
    const pdf = await PDFDocument.load(bytes)

    const newPdf = await PDFDocument.create()
    const [page] = await newPdf.copyPages(pdf, [0])
    newPdf.addPage(page)

    const newBytes = await newPdf.save()
    saveAs(new Blob([newBytes]), 'split.pdf')
  }

  const compressPDF = async () => {
    const file = files[0]
    if (!file) return

    const bytes = await file.arrayBuffer()
    const pdf = await PDFDocument.load(bytes)

    const compressed = await pdf.save({ useObjectStreams: true })
    saveAs(new Blob([compressed]), 'compressed.pdf')
  }

  const pdfToWord = () => {
    alert('Requires backend implementation')
  }

  const pdfToPPT = () => {
    alert('Requires backend implementation')
  }

  const tools = [
    { title: 'Merge PDF', icon: <MergeIcon />, action: mergePDFs },
    { title: 'Split PDF', icon: <ContentCutIcon />, action: splitPDF },
    { title: 'Compress PDF', icon: <CompressIcon />, action: compressPDF },
    { title: 'PDF to Word', icon: <DescriptionIcon />, action: pdfToWord },
    { title: 'PDF to PPT', icon: <SlideshowIcon />, action: pdfToPPT }
  ]

  return (
    <Container maxWidth="md" sx={{ mt: 5 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        PDF Tools
      </Typography>

      <Button
        variant="contained"
        component="label"
        startIcon={<UploadFileIcon />}
        sx={{ mb: 4 }}
      >
        Upload Files
        <input type="file" hidden multiple onChange={handleFiles} />
      </Button>

      <Grid container spacing={3}>
        {tools.map((tool, index) => (
          <Grid item xs={12} sm={6} key={index}>
            <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
              <CardContent sx={{ textAlign: 'center' }}>
                <div style={{ fontSize: 40, marginBottom: 10 }}>{tool.icon}</div>
                <Typography variant="h6" gutterBottom>
                  {tool.title}
                </Typography>
                <Button
                  variant="contained"
                  fullWidth
                  onClick={tool.action}
                >
                  Use Tool
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  )
}
