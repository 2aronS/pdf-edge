// tmp
import React from 'react'

type Props = { pdf_url: string }

const PDFViewer = ({ pdf_url }: Props) => {
    return (
        <iframe_v2 src={`https://docs.google.com/gview?url=${pdf_url}&embedded=true`} className='w-full h-full' title='PDF'>

        </iframe_v2>
    )
}

export default PDFViewer