import React from 'react'
import { Button, Chip, Divider, Grid2, ListItem, Stack, Typography } from '@mui/material'
import { router } from '@inertiajs/react'
import { Edit, ErrorOutline } from '@mui/icons-material'
import { AutocompleteMultiModalForm } from '../modals'

export const AutocompleteMultiProperty = ({
  label,
  value,
  render = null,
  options = [],
  valueKey = 'id',
  labelKey = 'label',
  fieldName = null,
  editable = false,
  required = true,
  placeholder = '',
  modalTitle = 'Επεξεργασία',
  fillButtonTitle = 'Συμπλήρωση',
  editButtonTitle = 'Επεξεργασία',
  missingValueMessage = 'Δεν έχει καταχωρηθεί',
  chipRequiredLabel = 'Απαιτείται',
  updateUrl = null,
  message = null,
  hasDivider = true
}) => {

  // ---------------------------------------------------------------------------------------
  // State
  // ---------------------------------------------------------------------------------------
  const [showForm, setShowForm] = React.useState(false)
  const isMissing = required && (!Array.isArray(value) || !value.length)
  const [isLoading, setIsLoading] = React.useState(false)

  // ---------------------------------------------------------------------------------------
  // Click handler
  // ---------------------------------------------------------------------------------------
  const handleClick = e => {
    e.currentTarget.blur()
    setShowForm(true)
  }

  // ---------------------------------------------------------------------------------------
  // Build a comma sparated string of selected labels
  // ---------------------------------------------------------------------------------------
  const selections = options.filter(option => value.some(v => v[valueKey] === option[valueKey]))
  const selectionLabels = selections.map(s => s[labelKey]).join(', ')

  // ---------------------------------------------------------------------------------------
  // Submit handler
  // data.field is an array of objects - Submit array of ids
  // ---------------------------------------------------------------------------------------
  const handleSubmit = data => {
    setIsLoading(true)
    router.put(updateUrl, {
      field: fieldName,
      value: data.field.map(item => item[valueKey])
    }, {
      preserveScroll: true,
      onFinish: () => {
        setIsLoading(false)
        setShowForm(false)
      }
    })
  }

  // ---------------------------------------------------------------------------------------
  // JSX
  // ---------------------------------------------------------------------------------------
  return (
    <>
      <ListItem sx={{ py: 2.5, px: 4 }}>
        <Grid2 container spacing={2} sx={{ width: '100%' }} alignItems="center">

          {/* 1. Label Column */}
          <Grid2 size={{ xs: 12, sm: 3 }}>
            <Typography variant="subtitle2" color="text.secondary" fontWeight={600}>
              {label}
            </Typography>
          </Grid2>

          {/* 2. Value Column (with Missing state handling) */}
          <Grid2 size={{ xs: 12, sm: 6 }}>
            {required && (!Array.isArray(value) || !value.length) ? (
              <Stack direction="row" spacing={1} alignItems="center">
                <Typography variant="body1" color="error.main" fontWeight={600}>
                  {missingValueMessage}
                </Typography>
                <Chip
                  size="small"
                  color="error"
                  variant="soft" // If using MUI Lab or custom theme, otherwise use default
                  label={chipRequiredLabel}
                  icon={<ErrorOutline sx={{ fontSize: '14px !important' }} />}
                  sx={{ fontWeight: 700, height: 22 }}
                />
              </Stack>
            ) : (
              render ||
              <Typography variant="body1" fontWeight={500}>
                {selectionLabels ? selectionLabels : placeholder}
              </Typography>
            )}
          </Grid2>

          {/* 3. Action Column */}
          <Grid2 size={{ xs: 12, sm: 3 }} sx={{ display: 'flex', justifyContent: 'flex-end' }}>
            {editable && (
              <Button
                size="small"
                variant={isMissing ? "contained" : "outlined"}
                color={isMissing ? "error" : "primary"}
                startIcon={<Edit fontSize="small" />}
                onClick={handleClick}
                sx={{
                  borderRadius: 2,
                  textTransform: 'none',
                  fontWeight: 700,
                  minWidth: '120px'
                }}
              >
                {
                  (!Array.isArray(value) || !value.length) ? fillButtonTitle : editButtonTitle
                }
              </Button>
            )}
          </Grid2>

        </Grid2>
      </ListItem >

      {hasDivider && <Divider component='li' />
      }

      <AutocompleteMultiModalForm
        open={showForm}
        title={modalTitle}
        label={label}
        value={value}
        options={options}
        valueKey={valueKey}
        labelKey={labelKey}
        required={required}
        onSubmit={handleSubmit}
        onCancel={() => setShowForm(false)}
        message={message}
        isLoading={isLoading}
      />
    </>
  )
}
