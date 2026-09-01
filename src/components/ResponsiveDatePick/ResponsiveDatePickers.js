import React from 'react';
import dayjs from 'dayjs';
import 'dayjs/locale/es';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import Input from '../InputStyle/Input';

export default function ResponsiveDatePickers({ value, onChange }) {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="es">
      <DatePicker
        value={value}
        onChange={onChange}
        format="DD/MM/YYYY"
        slots={{
          textField: (params) => {
            const { InputProps, inputProps, ref, ...other } = params;
            return (
              <div 
                ref={ref} // 1. ASIGNAMOS LA REFERENCIA AQUÍ para que el Popper sepa dónde anclarse
                style={{ 
                  position: 'relative', 
                  display: 'inline-block', 
                  width: '100%', 
                  maxWidth: '250px' 
                }}
              >
                <Input
                  {...inputProps}
                  {...other}
                  placeholder="Fecha de nacimiento"
                  style={{
                    border: '2px solid #3b82f6',
                    borderRadius: '6px',
                    padding: '10px 35px 10px 14px',
                    outline: 'none',
                    width: '100%',
                    marginBottom: '12px',
                    boxSizing: 'content-box'
                  }}
                />
                {/* Posicionamos el botón del calendario dentro del input */}
                <div 
                  style={{ 
                    position: 'absolute', 
                    right: '10px', 
                    top: '38%', 
                    transform: 'translateY(-50%)', 
                    cursor: 'pointer' 
                  }}
                >
                  {InputProps?.endAdornment}
                </div>
              </div>
            );
          },
        }}
        // 2. Le indicamos al Popper que tome como ancla el contenedor con la ref
        slotProps={{
          popper: {
            placement: 'bottom-start',
          },
        }}
      />
    </LocalizationProvider>
  );
}